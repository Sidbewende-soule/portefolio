import { RenderMode, ServerRoute } from '@angular/ssr';
import { DECK_PROJECTS } from './data/portfolio.data';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'admin',
    renderMode: RenderMode.Client,
  },
  {
    path: 'projets/:id',
    renderMode: RenderMode.Prerender,
    async getPrerenderParams() {
      return DECK_PROJECTS.map((project) => ({ id: project.id }));
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
