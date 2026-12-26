export interface PlatformItem {
  id: string;
  label: string;
  href: string;
  bgClass: string;
  ariaLabel: string;
  imageUrl?: string;
}

export const PLATFORMS: PlatformItem[] = [
  {
    id: 'youtube',
    label: 'YouTube',
    href: 'https://grabvex.com/youtube-video-downloader',
    bgClass: 'bg-[#ff0000]',
    ariaLabel: 'Open YouTube Video Download',
    imageUrl: 'https://i.ibb.co/hFyFKy54/You-Tube-social-white-square-2017-svg.png',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    href: 'https://grabvex.com/facebook-video-downloader',
    bgClass: 'bg-[#1877f2]',
    ariaLabel: 'Open Facebook Video Download',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    href: 'https://grabvex.com/instagram-video-downloader',
    bgClass: 'bg-instagram',
    ariaLabel: 'Open Instagram Video Download',
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    href: 'https://grabvex.com/tiktok-video-downloader',
    bgClass: 'bg-black',
    ariaLabel: 'Open TikTok Video Download',
    imageUrl: 'https://i.ibb.co/R8SKJj9/images.png',
  },
  {
    id: 'x',
    label: 'X',
    href: 'https://grabvex.com/x-video-downloader',
    bgClass: 'bg-black',
    ariaLabel: 'Open X Video Download',
  },
  {
    id: 'threads',
    label: 'threads',
    href: 'https://grabvex.com/threads-video-downloader',
    bgClass: 'bg-black',
    ariaLabel: 'Open Threads Video Download',
    imageUrl: 'https://i.ibb.co/twy5NppZ/unnamed.png',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    href: 'https://grabvex.com/pinterest-video-downloader',
    bgClass: 'bg-[#e60023]',
    ariaLabel: 'Open Pinterest Video Download',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://grabvex.com/linkedin-video-downloader',
    bgClass: 'bg-[#0a66c2]',
    ariaLabel: 'Open LinkedIn Video Download',
  },
];

export const AD_CONFIG = {
  key: '911ee250303f0d466e6e2cab58b077e0',
  scriptUrl: 'https://glamourpicklessteward.com/911ee250303f0d466e6e2cab58b077e0/invoke.js',
  width: 300,
  height: 250,
  slotCount: 5,
} as const;

export const BANNER_IMAGE_URL =
  'https://i.ibb.co.com/8gwrV98V/Screenshot-20260821-224724.jpg';

export const SHARE_APP_URL = 'https://tinyurl.com/y2h86sas';
