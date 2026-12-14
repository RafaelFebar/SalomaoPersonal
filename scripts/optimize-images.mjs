import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { mkdir, readdir, readFile } from 'node:fs/promises'
import sharp from 'sharp'
import convert from 'heic-convert'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const publicDirectory = path.join(root, 'public')
const sourceDirectory = path.join(root, 'assets', 'source-images')

const source = (...segments) => path.join(sourceDirectory, ...segments)
const output = (...segments) => path.join(publicDirectory, ...segments)

const EXTENSOES = ['.jpg', '.jpeg', '.png', '.webp', '.heic']

async function optimize(input, destination, width, quality, ampliar = false) {
  const heic = typeof input === 'string' && path.extname(input).toLowerCase() === '.heic'
  const imagem = heic ? await convert({ buffer: await readFile(input), format: 'JPEG', quality: 1 }) : input

  await mkdir(path.dirname(destination), { recursive: true })
  const { width: original } = await sharp(imagem).metadata()
  // Imagens menores que a largura alvo são ampliadas aqui (Lanczos + nitidez leve),
  // o que fica bem melhor do que deixar o navegador esticar.
  const precisaAmpliar = ampliar && original < width

  let pipeline = sharp(imagem).rotate().resize({
    width,
    withoutEnlargement: !precisaAmpliar,
    kernel: 'lanczos3',
  })
  if (precisaAmpliar) pipeline = pipeline.sharpen({ sigma: 0.7, m1: 0.6, m2: 1.2 })

  await pipeline
    .webp({ quality, alphaQuality: quality, smartSubsample: true, effort: 6 })
    .toFile(destination)
}

// ── Logo ──
// Regiões do arquivo original (1024×650): símbolo PS + anilhas em cima, nome embaixo.
const LOGO = source('logo', 'logo.png')
const SIMBOLO = { left: 30, top: 116, width: 964, height: 272 }
const COMPLETA = { left: 30, top: 116, width: 964, height: 412 }
const LETRAS = { left: 158, top: 116, width: 686, height: 272 }

// O verde escuro do logo vira branco para fundos escuros; o laranja continua igual.
async function clarear(buffer) {
  const { data, info } = await sharp(buffer).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]]
    const verdeEscuro = r < 120 && g < 140 && b < 120
    if (verdeEscuro) data.fill(255, i, i + 3)
  }
  return sharp(data, { raw: info }).png().toBuffer()
}

async function optimizeLogo() {
  const simbolo = await sharp(LOGO).extract(SIMBOLO).png().toBuffer()
  await Promise.all([
    optimize(simbolo, output('logo', 'simbolo.webp'), 480, 90),
    optimize(await clarear(simbolo), output('logo', 'simbolo-claro.webp'), 480, 90),
    optimize(await sharp(LOGO).extract(COMPLETA).png().toBuffer(), output('logo', 'logo.webp'), 720, 90),
  ])

  await sharp(LOGO)
    .extract(LETRAS)
    .resize(192, 192, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toFile(output('favicon.png'))
}

// ── Fotos ──
// Toda imagem colocada em assets/source-images/<pasta> vira public/<pasta>/<nome>.webp.
const PASTAS = [
  { pasta: 'Banner', largura: 2560, qualidade: 86, larguras: { 'banner-mobile': 1200 } },
  { pasta: 'FotosPedro', largura: 1200, qualidade: 80 },
  { pasta: 'AntesDepois', largura: 1400, qualidade: 80 },
]

async function optimizeFolder({ pasta, largura, qualidade, ampliar, larguras = {} }) {
  const arquivos = await readdir(source(pasta)).catch(() => [])
  const imagens = arquivos.filter((arquivo) => EXTENSOES.includes(path.extname(arquivo).toLowerCase()))
  await Promise.all(imagens.map((arquivo) => {
    const nome = path.parse(arquivo).name
    return optimize(
      source(pasta, arquivo),
      output(pasta, `${nome}.webp`),
      larguras[nome] ?? largura,
      qualidade,
      ampliar,
    )
  }))
  return imagens.length
}

const [, ...totais] = await Promise.all([
  optimizeLogo(),
  ...PASTAS.map(optimizeFolder),
])
PASTAS.forEach(({ pasta }, i) => console.log(`${pasta}: ${totais[i]} imagem(ns)`))
