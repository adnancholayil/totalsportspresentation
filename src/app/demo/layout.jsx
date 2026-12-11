import { DemoProviders } from '../../demo/DemoProviders';

export const metadata = {
  title: 'Interactive Demo',
  robots: {
    index: false,
    follow: false
  }
};

export default function DemoRootLayout({ children }) {
  return <DemoProviders>{children}</DemoProviders>;
}
