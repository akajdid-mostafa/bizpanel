import Head from 'next/head';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { SidebarProvider } from './SidebarContext';

const Layout = ({ children, title, metaTitle, metaDescription }) => {
  return (
    <SidebarProvider>
      <Head>
        <title>{metaTitle || 'BizPanel'}</title>
        <meta name="description" content={metaDescription || 'BizPanel Dashboard'} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </Head>
      <div className="flex min-h-screen bg-gray-50 font-sans">
        <Sidebar />
        <main className="flex-1 ml-0 xl:ml-20 p-4 xl:p-8 pb-24 xl:pb-8 w-full">
          <div className="max-w-[1600px] mx-auto">
            <Navbar title={title} />
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default Layout;
