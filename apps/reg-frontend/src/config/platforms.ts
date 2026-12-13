import { ENV } from './env'

export type PlatformId = 'hmmsim' | 'hmmsimlegacy' | 'openbve'

export interface PlatformMeta {
  id: PlatformId
  name: string
  shortCode: string
  color: string
}

export const PLATFORMS: Record<PlatformId, PlatformMeta> = {
  hmmsim: {
    id: 'hmmsim',
    name: 'Hmmsim 2',
    shortCode: 'H2',
    color: '#569E7B',
  },
  hmmsimlegacy: {
    id: 'hmmsimlegacy',
    name: 'Hmmsim Legacy',
    shortCode: 'HL',
    color: '#6C9B68',
  },
  openbve: {
    id: 'openbve',
    name: 'OpenBVE',
    shortCode: 'OB',
    color: '#636363',
  },
}

export const PLATFORM_ORDER: PlatformId[] = ['hmmsim', 'hmmsimlegacy', 'openbve']

export function isKnownPlatform(platform: string): platform is PlatformId {
  return platform === 'hmmsim' || platform === 'hmmsimlegacy' || platform === 'openbve'
}

export function getPlatformMeta(platform: string): PlatformMeta {
  if (isKnownPlatform(platform)) {
    return PLATFORMS[platform]
  }
  const normalized = platform.trim()
  return {
    id: 'openbve',
    name: normalized || 'Unknown',
    shortCode: (normalized.slice(0, 2) || '??').toUpperCase(),
    color: '#737373',
  }
}

export function encodeBase64Ascii(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (const byte of bytes) {
    binary += String.fromCharCode(byte)
  }
  return btoa(binary)
}

/**
 * 严格沿用旧版下载规则：
 * - hmmsim / hmmsimlegacy 跳转安装引导页，token 为 BASE64(("hm"|"hl")+packID)
 * - 其余平台直接使用文件自身的 FetchURL
 */
export function buildFileDownloadUrl(
  packageId: number,
  platform: string,
  fetchUrl: string | undefined,
  locale: string,
): string | null {
  if (platform === 'hmmsim' || platform === 'hmmsimlegacy') {
    const shortKey = platform === 'hmmsimlegacy' ? 'hl' : 'hm';
    const token = encodeBase64Ascii(`${shortKey}${packageId}`)
    const params = new URLSearchParams({
      t: token,
      l: locale,
    })
    return `${ENV.installEndpoint}?${params.toString()}`
  }
  return fetchUrl && fetchUrl.length > 0 ? fetchUrl : null
}
