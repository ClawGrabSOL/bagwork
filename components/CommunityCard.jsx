import Link from 'next/link';
import { Users, FileText } from 'lucide-react';

const CATEGORY_STYLES = {
  Meme:     'bg-yellow-50  text-yellow-700  border-yellow-200',
  DeFi:     'bg-green-50   text-green-700   border-green-200',
  NFT:      'bg-purple-50  text-purple-700  border-purple-200',
  Gaming:   'bg-pink-50    text-pink-700    border-pink-200',
  Utility:  'bg-blue-50    text-blue-700    border-blue-200',
  Social:   'bg-orange-50  text-orange-700  border-orange-200',
  AI:       'bg-cyan-50    text-cyan-700    border-cyan-200',
  Sports:   'bg-red-50     text-red-700     border-red-200',
  Music:    'bg-rose-50    text-rose-700    border-rose-200',
  General:  'bg-gray-50    text-gray-600    border-gray-200',
};

function timeAgo(iso) {
  const s = (Date.now() - new Date(iso)) / 1000;
  if (s < 60)    return 'just now';
  if (s < 3600)  return `${Math.floor(s/60)}m ago`;
  if (s < 86400) return `${Math.floor(s/3600)}h ago`;
  return `${Math.floor(s/86400)}d ago`;
}

export default function CommunityCard({ community }) {
  const { name, slug, description, category, member_count, post_count,
          created_at, banner_color, banner_image, icon_image, owner } = community;

  const catStyle = CATEGORY_STYLES[category] || CATEGORY_STYLES.General;

  return (
    <Link href={`/c/${slug}`} className="block group">
      <article className="card card-hover h-full flex flex-col">

        {/* Banner */}
        <div className="relative h-24 overflow-hidden shrink-0 rounded-t-xl">
          {banner_image ? (
            <img src={banner_image} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="w-full h-full transition-transform duration-500 group-hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${banner_color}33 0%, ${banner_color}11 100%)` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-white/60 via-transparent to-transparent" />
          <span className={`absolute top-2.5 right-2.5 badge border ${catStyle}`}>{category}</span>
        </div>

        {/* Content */}
        <div className="px-4 pt-3 pb-4 flex flex-col gap-2.5 flex-1">
          <div className="flex items-center gap-3">
            <div className="shrink-0">
              {icon_image ? (
                <img src={icon_image} alt={name} className="w-10 h-10 rounded-xl object-cover border border-bag-border shadow-sm" />
              ) : (
                <div className="w-10 h-10 rounded-xl border border-bag-border shadow-sm flex items-center justify-center text-sm font-bold text-white"
                  style={{ backgroundColor: banner_color || '#1acd33' }}>
                  {name[0].toUpperCase()}
                </div>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-bag-text text-[15px] group-hover:text-bag-accent transition-colors leading-snug break-words">
                {name}
              </h3>
              <p className="text-[11px] text-bag-muted mt-0.5">by @{owner}</p>
            </div>
          </div>

          {description && (
            <p className="text-xs text-bag-dim leading-relaxed line-clamp-2">{description}</p>
          )}

          <div className="flex items-center gap-4 pt-1 mt-auto border-t border-bag-border">
            <span className="stat">
              <Users size={11} />
              <span className="font-semibold text-bag-text">{member_count.toLocaleString()}</span>
            </span>
            <span className="stat">
              <FileText size={11} />
              <span className="font-semibold text-bag-text">{post_count}</span>
            </span>
            <span className="text-[11px] text-bag-muted ml-auto">{timeAgo(created_at)}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
