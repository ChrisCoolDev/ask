import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

const askMonochromeTheme = {
  name: 'ask-monochrome',
  type: 'light',
  colors: {
    'editor.background': '#ffffff',
    'editor.foreground': '#000000',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: {
        foreground: '#8d8d86',
      },
    },
    {
      scope: ['keyword', 'storage.type', 'storage.modifier', 'keyword.control', 'keyword.operator.word'],
      settings: {
        foreground: '#000000',
      },
    },
    {
      scope: ['entity.name.type', 'support.type', 'entity.name.class', 'storage.type.haskell', 'entity.name.namespace'],
      settings: {
        foreground: '#000000',
      },
    },
    {
      scope: ['entity.name.function', 'support.function', 'meta.function-call'],
      settings: {
        foreground: '#000000',
      },
    },
    {
      scope: ['string', 'string.quoted', 'constant.other.symbol'],
      settings: {
        foreground: '#52524c',
      },
    },
    {
      scope: ['constant.numeric', 'constant.language', 'constant.character'],
      settings: {
        foreground: '#000000',
      },
    },
    {
      scope: ['variable', 'variable.parameter', 'variable.other'],
      settings: {
        foreground: '#262624',
      },
    },
    {
      scope: ['punctuation', 'keyword.operator', 'meta.brace'],
      settings: {
        foreground: '#6b6b65',
      },
    },
    {
      scope: ['support.type.property-name', 'entity.name.tag'],
      settings: {
        foreground: '#000000',
      },
    },
  ],
};

export default defineConfig({
  site: process.env.SITE_URL || process.env.CF_PAGES_URL || 'https://ask-framework.dev',
  integrations: [mdx()],
  markdown: {
    shikiConfig: {
      theme: askMonochromeTheme,
      wrap: false,
    },
  },
});
