import { Navigate, Route, Routes } from 'react-router-dom';

import { RequireAuth } from '@/app/guards/RequireAuth';
import { RoutePlaceholder } from './RoutePlaceholder';
import { AppLayout } from './AppLayout';

export function AppRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="/login" replace />} />
      <Route
        path="/login"
        element={
          <RoutePlaceholder
            title="Entrar no Relatórios IA"
            description="Integração com Supabase Auth será adicionada na Fase 4."
            actionLabel="Fazer login (stub)"
            onAction={() => {
              console.info('TODO: implementar Supabase Auth.');
            }}
          />
        }
      />
      <Route
        path="/signup"
        element={
          <RoutePlaceholder
            title="Criar conta"
            description="O fluxo de onboarding completo chega na Fase 5."
            actionLabel="Criar conta (stub)"
            onAction={() => {
              console.info('TODO: implementar Supabase Auth.');
            }}
          />
        }
      />
      <Route element={<RequireAuth />}>
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route
            path="dashboard"
            element={
              <RoutePlaceholder
                title="Dashboard"
                description="Visão geral dos relatórios, uso do plano e próximos passos será montada aqui."
              />
            }
          />
          <Route
            path="projects"
            element={
              <RoutePlaceholder
                title="Projetos"
                description="Listagem e CRUD dos projetos por organização."
                actionLabel="Novo projeto"
                onAction={() => {
                  console.info('TODO: abrir modal de novo projeto.');
                }}
              />
            }
          />
          <Route
            path="projects/:projectId"
            element={
              <RoutePlaceholder
                title="Detalhes do projeto"
                description="Timeline dos relatórios gerados para o projeto selecionado."
              />
            }
          />
          <Route
            path="reports"
            element={
              <RoutePlaceholder
                title="Relatórios"
                description="Tabela com filtros combinando status, responsável e projetos."
              />
            }
          />
          <Route
            path="reports/:reportId"
            element={
              <RoutePlaceholder
                title="Visualizar relatório"
                description="Resumo com preview do PDF final e metadados principais."
              />
            }
          />
          <Route
            path="reports/:reportId/edit"
            element={
              <RoutePlaceholder
                title="Editor de relatório"
                description="Editor markdown com AI assistida e histórico de alterações."
              />
            }
          />
          <Route
            path="settings"
            element={
              <RoutePlaceholder
                title="Configurações da organização"
                description="Dados da empresa, preferências e políticas de segurança."
              />
            }
          />
          <Route
            path="billing"
            element={
              <RoutePlaceholder
                title="Faturamento"
                description="Aqui entram o plano atual, limites e links para o portal Stripe."
              />
            }
          />
        </Route>
        <Route
          path="/admin/overview"
          element={
            <RoutePlaceholder
              title="Admin • Visão Geral"
              description="Indicadores de MRR, assinaturas ativas e falhas recentes."
            />
          }
        />
        <Route
          path="/admin/users"
          element={<RoutePlaceholder title="Admin • Usuários" description="Busca e ações de usuários." />}
        />
        <Route
          path="/admin/subscriptions"
          element={
            <RoutePlaceholder
              title="Admin • Assinaturas"
              description="Status atual das assinaturas e faturas via Stripe."
            />
          }
        />
        <Route
          path="/admin/usage"
          element={
            <RoutePlaceholder title="Admin • Uso" description="Heatmap de relatórios e consumo de storage." />
          }
        />
        <Route
          path="/admin/templates"
          element={
            <RoutePlaceholder
              title="Admin • Templates"
              description="CRUD de modelos de relatório para acelerar a criação."
            />
          }
        />
        <Route
          path="/admin/logs"
          element={
            <RoutePlaceholder title="Admin • Logs" description="Falhas de upload, geração e exportação." />
          }
        />
      </Route>
      <Route
        path="*"
        element={
          <RoutePlaceholder
            title="404 — Página não encontrada"
            description={
              <span>
                O caminho informado ainda não faz parte do roteiro. Volte para o{' '}
                <a className="underline" href="/app/dashboard">
                  dashboard
                </a>
                .
              </span>
            }
          />
        }
      />
    </Routes>
  );
}
