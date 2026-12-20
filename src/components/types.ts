import type { AppRoute } from '../providers/router-provider/routes';

export interface NavItem {
  icon: React.JSX.Element;
  title: string;
  path: AppRoute;
  protected?: boolean;
}
