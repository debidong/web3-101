import { defineConfig } from 'vitepress'
import { withMermaid } from 'vitepress-plugin-mermaid'

export default withMermaid(
  defineConfig({
    title: 'web3-101',
    description: 'Go 后端 / SRE 视角下的以太坊底层与 Web3 后端工程实战笔记',
    lang: 'zh-CN',
    base: '/web3-101/',
    lastUpdated: true,

    markdown: {
      math: true
    },

    themeConfig: {
      siteTitle: 'web3-101',

      nav: [
        { text: '首页', link: '/' },
        { text: 'W1 以太坊基础', link: '/w1-ethereum-basics/00-sre-architecture-map' },
        { text: 'GitHub 仓库', link: 'https://github.com/debidong/web3-101' }
      ],

      sidebar: [
        {
          text: 'W1 · 账户模型与交易生命周期',
          items: [
            {
              text: '00 · 以太坊交易如何流转',
              link: '/w1-ethereum-basics/00-sre-architecture-map'
            },
            {
              text: '01 · 账户模型与序号机制',
              link: '/w1-ethereum-basics/01-accounts-and-nonce'
            },
            {
              text: '02 · 交易结构、燃料费与编解码',
              link: '/w1-ethereum-basics/02-transactions-gas-and-abi'
            },
            {
              text: '03 · 生命周期、内存池与回执日志',
              link: '/w1-ethereum-basics/03-lifecycle-mempool-and-logs'
            }
          ]
        }
      ],

      search: {
        provider: 'local'
      },

      outline: {
        label: '本页目录',
        level: [2, 3]
      },

      docFooter: {
        prev: '上一篇',
        next: '下一篇'
      },

      lastUpdated: {
        text: '最后更新于'
      },

      socialLinks: [
        { icon: 'github', link: 'https://github.com/debidong/web3-101' }
      ]
    },

    mermaid: {
      theme: 'neutral'
    }
  })
)
