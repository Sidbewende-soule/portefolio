import { ActivatedRouteSnapshot, ResolveFn, Routes } from '@angular/router';
import { DECK_PROJECTS } from './data/portfolio.data';
import { HomePageComponent } from './pages/home/home-page.component';
import { ProjectsPageComponent } from './pages/projects/projects-page.component';
import { ProjectDetailPageComponent } from './pages/project-detail/project-detail-page.component';
import { AboutPageComponent } from './pages/about/about-page.component';
import { ContactPageComponent } from './pages/contact/contact-page.component';
import { ToolConverterPageComponent } from './pages/tool-converter/tool-converter-page.component';

const resolveProjectTitle: ResolveFn<string> = (route: ActivatedRouteSnapshot) => {
  const slug = route.paramMap.get('id');
  const project = DECK_PROJECTS.find((item) => item.id === slug);
  return project
    ? `${project.title} — Étude de cas · Dominique SOULE`
    : 'Projet · Dominique SOULE';
};

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Dominique SOULE — Ingénieur Logiciel (Web, Mobile & IA)',
  },
  {
    path: 'projets',
    component: ProjectsPageComponent,
    title: 'Projets · Dominique SOULE — Ingénieur Logiciel',
  },
  {
    path: 'projets/:id',
    component: ProjectDetailPageComponent,
    title: resolveProjectTitle,
  },
  {
    path: 'a-propos',
    component: AboutPageComponent,
    title: 'À propos · Dominique SOULE — Ingénieur Logiciel & Architecture Système',
  },
  {
    path: 'outil-converter',
    component: ToolConverterPageComponent,
    title: 'Outil Converter gratuit (PNG, JPG, WebP) · Dominique SOULE',
  },
  {
    path: 'contact',
    component: ContactPageComponent,
    title: 'Contact · Dominique SOULE — Ingénieur Logiciel',
  },
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin-page.component').then((m) => m.AdminPageComponent),
    title: 'Administration · Dominique SOULE',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
