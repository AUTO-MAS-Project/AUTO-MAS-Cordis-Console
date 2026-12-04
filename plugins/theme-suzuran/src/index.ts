import { fileURLToPath } from 'node:url'
import type { Feature } from '@auto-mas/plugin-sdk/server/features'

const root = fileURLToPath(new URL('./assets/suzuran/', import.meta.url))

export default function createFeature(): Feature {
  return { id: 'theme-suzuran', name: '铃兰黄', description: '暖黄色配色、磨砂面板和铃兰背景', component: {
    inject: ['mas.theme'],
    apply(ctx) {
      ctx.get('mas.theme')!.register(ctx, 'theme.json', { root })
    },
  } }
}
