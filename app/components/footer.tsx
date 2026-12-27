import siteMetaData from 'app/siteMetadata';
import SocialIcon from './social-icons';

interface FooterItem {
  name: string;
  icon: 'github' | 'linkedin';
  href: string;
}

const footerItems: FooterItem[] = [
  {
    name: 'github',
    icon: 'github',
    href: siteMetaData.github,
  },
  {
    name: 'linkedin',
    icon: 'linkedin',
    href: siteMetaData.linkedin,
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-line py-8">
      <div className="flex flex-row-reverse items-center justify-between">
        <div className="flex space-x-4">
          {footerItems.map((item) => (
            <SocialIcon
              key={item.name}
              kind={item.icon}
              size={6}
              href={item.href}
            />
          ))}
        </div>
        <div className="flex space-x-2 text-sm text-muted">
          <div>{siteMetaData.author}</div>
          <div>{` • `}</div>
          <div>{`© ${new Date().getFullYear()}`}</div>
        </div>
      </div>
    </footer>
  );
}
