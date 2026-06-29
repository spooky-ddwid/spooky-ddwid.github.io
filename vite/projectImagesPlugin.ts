import fs from 'node:fs'
import path from 'node:path'
import type { Plugin, ViteDevServer } from 'vite'

const VIRTUAL_MODULE_ID = 'virtual:project-images'
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID

const IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.jfif',
  '.jpe',
  '.pjpeg',
  '.pjp',
  '.webp',
  '.svg',
  '.gif',
  '.avif',
  '.bmp',
  '.heic',
  '.heif',
])

function isImageFile(fileName: string) {
  return IMAGE_EXTENSIONS.has(path.extname(fileName).toLowerCase())
}

function naturalCompare(a: string, b: string) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
}

function scanProjectImages(publicDir: string): Record<string, string[]> {
  const imagesRoot = path.join(publicDir, 'images')
  const manifest: Record<string, string[]> = {}

  if (!fs.existsSync(imagesRoot)) return manifest

  for (const entry of fs.readdirSync(imagesRoot, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue

    const folderPath = path.join(imagesRoot, entry.name)
    const files = fs
      .readdirSync(folderPath)
      .filter(isImageFile)
      .sort(naturalCompare)
      .map((file) => `/images/${entry.name}/${file}`)

    if (files.length > 0) manifest[entry.name] = files
  }

  return manifest
}

function isInsideImagesDir(filePath: string, imagesDir: string) {
  const relative = path.relative(imagesDir, filePath)
  return relative !== '' && !relative.startsWith('..') && !path.isAbsolute(relative)
}

function invalidateManifest(server: ViteDevServer) {
  const module = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID)
  if (!module) return

  server.moduleGraph.invalidateModule(module)
  server.reloadModule(module)
}

export function projectImagesPlugin(): Plugin {
  let root = process.cwd()
  let imagesDir = path.join(root, 'public', 'images')

  const loadManifest = () =>
    `export default ${JSON.stringify(scanProjectImages(path.join(root, 'public')))}`

  return {
    name: 'project-images',
    configResolved(config) {
      root = config.root
      imagesDir = path.join(root, 'public', 'images')
    },
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) return RESOLVED_VIRTUAL_MODULE_ID
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) return loadManifest()
    },
    configureServer(server) {
      if (!fs.existsSync(imagesDir)) return

      server.watcher.add(imagesDir)

      const refreshManifest = (filePath: string) => {
        if (!isInsideImagesDir(filePath, imagesDir)) return
        invalidateManifest(server)
      }

      server.watcher.on('add', refreshManifest)
      server.watcher.on('unlink', refreshManifest)
      server.watcher.on('change', refreshManifest)
    },
  }
}
