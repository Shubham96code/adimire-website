import type { AnySceneVariant } from './SceneStage3DInner';
import type { IndustrySceneVariant } from './models/IndustryModels';

export function mapIndustryToScene(slugOrName: string): IndustrySceneVariant {
  const s = slugOrName.toLowerCase();
  if (s.includes('health') || s.includes('med')) return 'healthcare';
  if (s.includes('agri') || s.includes('farm') || s.includes('kisan')) return 'agriculture';
  if (s.includes('real') || s.includes('prop') || s.includes('housing')) return 'real-estate';
  if (s.includes('fin') || s.includes('bank') || s.includes('fintech')) return 'finance';
  if (s.includes('retail') || s.includes('comm') || s.includes('shop') || s.includes('hosp')) return 'retail';
  if (s.includes('edu') || s.includes('learn')) return 'education';
  return 'solutions';
}

export function mapPortfolioToScene(
  slug: string,
  industry: string,
  category: string
): AnySceneVariant {
  const s = `${slug} ${industry} ${category}`.toLowerCase();
  if (s.includes('prop') || s.includes('real estate') || s.includes('housing')) return 'real-estate';
  if (s.includes('kisan') || s.includes('agri')) return 'agriculture';
  if (s.includes('med') || s.includes('health') || s.includes('clinic')) return 'healthcare';
  if (s.includes('dine') || s.includes('commerce') || s.includes('retail')) return 'retail';
  if (s.includes('fin') || s.includes('ledger')) return 'finance';
  if (s.includes('ai') || s.includes('neural') || s.includes('rag')) return 'ai';
  if (s.includes('security') || s.includes('rbac') || s.includes('zero')) return 'cybersecurity';
  if (s.includes('cloud') || s.includes('devops')) return 'cloud';
  if (s.includes('mobile') || s.includes('app')) return 'mobile';
  return 'web';
}

export function mapArticleToScene(slug: string, category: string): AnySceneVariant {
  const s = `${slug} ${category}`.toLowerCase();
  if (s.includes('rbac') || s.includes('security') || s.includes('rls') || s.includes('auth')) {
    return 'cybersecurity';
  }
  if (s.includes('webgl') || s.includes('3d') || s.includes('three') || s.includes('ux')) {
    return 'ux';
  }
  if (s.includes('ai') || s.includes('ml') || s.includes('llm') || s.includes('rag')) {
    return 'ai';
  }
  if (s.includes('mobile') || s.includes('offline') || s.includes('field')) {
    return 'mobile';
  }
  if (s.includes('data') || s.includes('sql') || s.includes('postgres')) {
    return 'database';
  }
  if (s.includes('cloud') || s.includes('devops') || s.includes('ci')) {
    return 'cloud';
  }
  return 'insights-hub';
}
