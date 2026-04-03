import Link from 'next/link';
import CommunityCard from '@/components/CommunityCard';
import { getAllCommunities, totalCommunities } from '@/lib/db';
import { ArrowRight, Layers, Users, Globe } from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getData() {
  const [newest, popular, total] = await Promise.all([
    getAllCommunities({ sort: 'newest'  }).then(r => r.slice(0, 6)),
    getAllCommunities({ sort: 'popular' }).then(r => r.slice(0, 6)),
    totalCommunities(),
  ]);
  return { newest, popular, total };
}

export default async function HomePage() {
  const { newest, popular, total } = await getData();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">

      {/* Hero */}
      <section className="py-20 sm:py-28">
        <div className="max-w-3xl">
          {total > 0 && (
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-bag-accent/10 border border-bag-accent/20 text-[12px] font-semibold text-bag-accent">
              <span className="w-1.5 h-1.5 rounded-full bg-bag-accent animate-pulse" />
              {total.toLocaleString()} {total === 1 ? 'community' : 'communities'} live
            </div>
          )}

          <h1 className="text-5xl sm:text-7xl font-bold text-bag-text leading-[1.02] tracking-tight mb-6">
            Every BagsApp<br />
            token needs a<br />
            <span className="text-bag-accent">community.</span>
          </h1>

          <p className="text-bag-dim text-lg sm:text-xl max-w-xl leading-relaxed mb-10">
            Bagwork is the home for every token launched on BagsApp.
            Create your community, grow your holders, and own your space — free forever.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/create"
              className="flex items-center gap-2 bg-bag-accent hover:bg-bag-accent2 text-white font-semibold px-7 py-3.5 rounded-xl transition-all duration-150 text-[15px] active:scale-[.97] shadow-md shadow-bag-accent/20"
            >
              Create Community
              <ArrowRight size={16} />
            </Link>
            <Link href="/explore"
              className="flex items-center gap-2 bg-white hover:bg-bag-surface text-bag-dim font-medium px-7 py-3.5 rounded-xl border border-bag-border transition-all duration-150 text-[15px] active:scale-[.97]"
            >
              Explore All
            </Link>
          </div>
        </div>
      </section>

      {/* Popular */}
      {popular.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="section-title mb-1">Trending</p>
              <h2 className="text-xl font-bold text-bag-text">Most Popular</h2>
            </div>
            <Link href="/explore?sort=popular" className="flex items-center gap-1 text-[13px] text-bag-muted hover:text-bag-accent transition-colors font-medium">
              See all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popular.map(c => <CommunityCard key={c.id} community={c} />)}
          </div>
        </section>
      )}

      {/* Newest */}
      {newest.length > 0 && (
        <section className="mb-16">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="section-title mb-1">Fresh</p>
              <h2 className="text-xl font-bold text-bag-text">Just Launched</h2>
            </div>
            <Link href="/explore?sort=newest" className="flex items-center gap-1 text-[13px] text-bag-muted hover:text-bag-accent transition-colors font-medium">
              See all <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {newest.map(c => <CommunityCard key={c.id} community={c} />)}
          </div>
        </section>
      )}

      {/* Empty */}
      {total === 0 && (
        <section className="py-20 text-center border-2 border-dashed border-bag-border rounded-2xl mb-16">
          <div className="w-12 h-12 rounded-2xl bg-bag-surface border border-bag-border flex items-center justify-center mx-auto mb-4">
            <Layers size={22} className="text-bag-muted" />
          </div>
          <h3 className="text-lg font-bold text-bag-text mb-2">No communities yet</h3>
          <p className="text-bag-muted text-sm mb-6">Launch the first community for a BagsApp token.</p>
          <Link href="/create" className="btn-primary">Create the first one</Link>
        </section>
      )}

      {/* How it works */}
      <section className="border-t border-bag-border py-16 mb-8">
        <div className="text-center mb-10">
          <p className="section-title mb-2">How it works</p>
          <h2 className="text-2xl font-bold text-bag-text">From token launch to community in minutes</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { Icon: Layers, num: '01', title: 'Create', desc: 'Name your community after your token. Upload a banner and icon. Set your rules. Takes under a minute.' },
            { Icon: Users,  num: '02', title: 'Grow',   desc: 'Share your link with holders. Anyone can join, post, and discuss your token — no gatekeeping.' },
            { Icon: Globe,  num: '03', title: 'Own it', desc: 'Your community lives here permanently. No BagsApp policy can shut it down. It\'s yours.' },
          ].map(({ Icon, num, title, desc }) => (
            <div key={title} className="bg-bag-surface border border-bag-border rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-bag-accent/10 border border-bag-accent/20 flex items-center justify-center">
                  <Icon size={17} className="text-bag-accent" />
                </div>
                <span className="text-[11px] font-bold text-bag-muted tracking-widest">{num}</span>
              </div>
              <h3 className="font-bold text-bag-text text-[17px] mb-2">{title}</h3>
              <p className="text-sm text-bag-dim leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
