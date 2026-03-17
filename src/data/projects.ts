import projectPlaceholder from '../assets/project-placeholder.svg'

export type Project = {
  id: string
  title: string
  description: string
  techStack: string[]
  screenshotSrc: string
  links?: {
    demo?: string
    repo?: string
  }
}

export const projects: Project[] = [
  {
    id: 'portfolio',
    title: '个人作品集网站',
    description:
      'React + TypeScript + Tailwind CSS 构建的作品集站点，包含 Hero、项目展示与深色渐变风格。',
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    screenshotSrc: projectPlaceholder,
    links: {
      // 替换为真实地址（确保链接可点击）
      demo: '#',
      repo: '#',
    },
  },
  {
    id: 'todo',
    title: '任务管理应用',
    description:
      '支持筛选、快捷键与本地持久化的待办应用，注重交互细节与性能。',
    techStack: ['React', 'TypeScript', 'LocalStorage'],
    screenshotSrc: projectPlaceholder,
    links: {
      demo: '#',
      repo: '#',
    },
  },
  {
    id: 'dashboard',
    title: '数据看板',
    description:
      '卡片式布局的数据看板，包含图表占位与响应式布局，便于扩展到真实业务数据。',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    screenshotSrc: projectPlaceholder,
    links: {
      demo: '#',
      repo: '#',
    },
  },
]
