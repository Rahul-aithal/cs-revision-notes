import { defineConfig } from 'vitepress'

const subjects = [
  { text: 'DBMS', link: '/01_DBMS_Revision' },
  { text: 'Operating Systems', link: '/02_OS_Revision' },
  { text: 'Computer Networks', link: '/03_Computer_Networks_Revision' },
  { text: 'Crypto & Network Security', link: '/04_Crypto_Network_Security_Revision' },
  { text: 'DSA', link: '/06_DSA_Revision' },
  { text: 'Java 17', link: '/07_Java17_Revision' },
]

export default defineConfig({
  title: 'Preps',
  description: 'MCQ revision notes: DBMS, OS, Computer Networks, Cryptography & Network Security, DSA, Java 17',
  // GitHub Pages project sites live at /<repo>/ — the deploy workflow sets BASE.
  base: process.env.BASE || '/',
  cleanUrls: true,
  srcExclude: ['README.md'],
  // Notes use <T1 start>, <P1, P2> etc. as text — don't treat them as HTML tags.
  // ...and lines ending in F = {A → B, …} are FD sets, not {attr} syntax.
  markdown: { html: false, attrs: { disable: true } },
  head: [['link', { rel: 'icon', href: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>📘</text></svg>' }]],

  themeConfig: {
    nav: [
      { text: 'Notes', items: subjects },
      { text: 'Practice Test', link: '/05_Practice_Test' },
    ],
    sidebar: [
      { text: 'Start', items: [{ text: 'Home', link: '/' }] },
      { text: 'Revision Notes', items: subjects },
      { text: 'Test Yourself', items: [{ text: 'Practice Test (80 MCQs)', link: '/05_Practice_Test' }] },
    ],
    search: {
      provider: 'local',
      options: { detailedView: true },
    },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    darkModeSwitchLabel: 'Theme',
    returnToTopLabel: 'Back to top',
  },
})
