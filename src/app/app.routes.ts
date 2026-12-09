import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home-page.component';
import { ProjectsPageComponent } from './pages/projects/projects-page.component';
import { ProjectDetailPageComponent } from './pages/project-detail/project-detail-page.component';
import { AboutPageComponent } from './pages/about/about-page.component';
import { ContactPageComponent } from './pages/contact/contact-page.component';
import { ToolConverterPageComponent } from './pages/tool-converter/tool-converter-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: 'Dominique SOULE — Ingénieur Web',
  },
  {
    path: 'projets',
    component: ProjectsPageComponent,
    title: 'Projets · Dominique SOULE',
  },
  {
    path: 'projets/:id',
    component: ProjectDetailPageComponent,
    title: 'Projet · Dominique SOULE',
  },
  {
    path: 'a-propos',
    component: AboutPageComponent,
    title: 'À propos · Dominique SOULE',
  },
  {
    path: 'outil-converter',
    component: ToolConverterPageComponent,
    title: 'Outil Converter · Dominique SOULE',
  },
  {
    path: 'contact',
    component: ContactPageComponent,
    title: 'Contact · Dominique SOULE',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
