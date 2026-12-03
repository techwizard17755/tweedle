import { useMemo, useState } from 'react';
import { Home, Compass, Plus, ShoppingBag, UserRound, Search, Bell, Heart, MessageCircle, Bookmark, Share2, Sparkles, SlidersHorizontal, ArrowUpRight, Check, X, Leaf, ChevronRight, Sun, Moon, Send } from 'lucide-react';

const initialPosts = [
  {
    id: 1, type: 'story', category: 'SLOW LIVING', creator: 'maya.builds', name: 'Maya Chen', avatar: 'MC', time: '2h ago',
    title: 'A tiny reminder to leave a little room in your day for absolutely nothing.',
    body: 'No optimizing, no catching up. Just a walk around the block and noticing the light.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=85',
    likes: 284, replies: 18, tag: 'A thought from your community',
  },
  {
    id: 2, type: 'product', category: 'OBJECTS WITH INTENTION', creator: 'formandfield', name: 'Form & Field', avatar: 'FF', time: 'Featured maker',
    title: 'The everyday ceramic cup, rethought.', body: 'Hand-thrown stoneware, made in small batches in Portland. Dishwasher safe.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=85',
    price: '$38', likes: 96, replies: 7, tag: 'Picked for you · based on your interest in ceramics',
  },
  {
    id: 3, type: 'prompt', category: 'COMMUNITY PROMPT', creator: 'thegoodquestion', name: 'The Good Question', avatar: 'GQ', time: 'Today',
    title: 'What’s a small thing that made your week better?', body: 'Share a moment, a place, or a recommendation. No big answer needed.',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85',
    likes: 143, replies: 32, tag: 'An open prompt · share only if you feel like it',
  },
];

const navItems = [
  { id: 'Home', icon: Home }, { id: 'Discover', icon: Compass }, { id: 'Create', icon: Plus }, { id: 'Shop', icon: ShoppingBag }, { id: 'Profile', icon: UserRound },
];

function Avatar({ initials, small = false }) {
  return <div className={`avatar ${small ? 'avatar-small' : ''}`}>{initials}</div>;
}

function PostCard({ post, liked, saved, onLike, onSave, onReply }) {
  return (
    <article className="post-card">
      <div className="post-meta">
        <Avatar initials={post.avatar} small />
        <div className="creator-copy"><strong>{post.name}</strong><span>@{post.creator} <i>·</i> {post.time}</span></div>
        <button className="icon-button more-button" aria-label="More post options">···</button>
      </div>
      <div className="post-label"><span className={`label-dot ${post.type}`} />{post.category}</div>
      <h2>{post.title}</h2>
      <p className="post-body">{post.body}</p>
      <div className="image-wrap">
        <img src={post.image} alt="" />
        {post.type === 'product' && <span className="image-price">{post.price}</span>}
      </div>
      <div className="recommendation-note"><Sparkles size={13} />{post.tag}</div>
      {post.type === 'prompt' && <button className="answer-button" onClick={onReply}>Share a thought <ArrowUpRight size={16} /></button>}
      {post.type === 'product' && <button className="product-button" onClick={() => window.alert('Thanks for your interest! Checkout is a demo in this prototype.')}>Explore this maker <ArrowUpRight size={16} /></button>}
      <div className="post-actions">
        <button className={liked ? 'action active' : 'action'} onClick={onLike} aria-label={liked ? 'Unlike' : 'Like'}><Heart size={19} fill={liked ? 'currentColor' : 'none'} /><span>{post.likes + (liked ? 1 : 0)}</span></button>
        <button className="action" onClick={onReply} aria-label="Reply"><MessageCircle size={19} /><span>{post.replies}</span></button>
        <button className={saved ? 'action active save-action' : 'action save-action'} onClick={onSave} aria-label={saved ? 'Remove saved post' : 'Save post'}><Bookmark size={19} fill={saved ? 'currentColor' : 'none'} /></button>
        <button className="action share-action" onClick={() => window.alert('Sharing is not connected in this demo.')} aria-label="Share"><Share2 size={18} /></button>
      </div>
    </article>
  );
}

function CreateModal({ onClose, onPublish }) {
  const [text, setText] = useState('');
  return <div className="modal-backdrop" onClick={onClose}><section className="create-modal" onClick={e => e.stopPropagation()}>
    <div className="modal-head"><div><span className="eyebrow">MAKE SOMETHING</span><h2>Your point of view belongs here.</h2></div><button className="icon-button" onClick={onClose} aria-label="Close"><X size={20} /></button></div>
    <textarea autoFocus maxLength={280} value={text} onChange={e => setText(e.target.value)} placeholder="A thought, a question, a little discovery…" />
    <div className="modal-foot"><span>{text.length}/280 · You choose who can see this</span><button className="primary-button" disabled={!text.trim()} onClick={() => onPublish(text)}>Share <Send size={15} /></button></div>
  </section></div>;
}

export default function App() {
  const [active, setActive] = useState('Home');
  const [liked, setLiked] = useState({});
  const [saved, setSaved] = useState({});
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState('');
  const [query, setQuery] = useState('');
  const [showControls, setShowControls] = useState(false);
  const [following, setFollowing] = useState(false);
  const [posts, setPosts] = useState(initialPosts);
  const [dark, setDark] = useState(true);

  const visiblePosts = useMemo(() => {
    const source = active === 'Shop' ? posts.filter(p => p.type === 'product') : posts;
    if (!query.trim()) return source;
    const q = query.toLowerCase();
    return source.filter(p => `${p.title} ${p.body} ${p.category} ${p.name}`.toLowerCase().includes(q));
  }, [active, posts, query]);

  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2400); };
  const handleNav = id => { if (id === 'Create') { setModal(true); return; } setActive(id); setQuery(''); };
  const handlePublish = text => {
    setPosts([{ id: Date.now(), type: 'story', category: 'YOUR COMMUNITY', creator: 'you', name: 'You', avatar: 'YO', time: 'just now', title: text, body: 'Shared with your community. You can edit or remove your post anytime.', image: 'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=85', likes: 0, replies: 0, tag: 'Your post · visible to your community' }, ...posts]);
    setModal(false); setActive('Home'); notify('Your post is live.');
  };

  return (
    <div className={`app-shell ${dark ? 'theme-dark' : 'theme-light'}`}>
      <aside className="desktop-rail">
        <a className="brand" href="#home" onClick={() => setActive('Home')}><span className="brand-mark">t</span><span>tweedle<span className="brand-period">.</span></span></a>
        <nav className="rail-nav">{navItems.map(({ id, icon: Icon }) => <button key={id} className={`rail-item ${active === id ? 'selected' : ''}`} onClick={() => handleNav(id)}><Icon size={20} strokeWidth={active === id ? 2.4 : 1.8} /><span>{id}</span>{id === 'Create' && <span className="rail-create">+</span>}</button>)}</nav>
        <div className="rail-bottom"><button className="settings-link" onClick={() => setShowControls(v => !v)}><SlidersHorizontal size={17} /> Your feed settings</button><div className="rail-user"><Avatar initials="YO" small /><div><strong>Your space</strong><span>Preferences & privacy</span></div></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar"><div className="mobile-brand"><span className="brand-mark">t</span><b>tweedle<span className="brand-period">.</span></b></div><div className="topbar-title"><span className="eyebrow">YOUR CORNER OF THE INTERNET</span><h1>{active === 'Home' ? 'A little of what you love.' : active === 'Discover' ? 'Follow your curiosity.' : active === 'Shop' ? 'Good things, thoughtfully found.' : 'Your space, your pace.'}</h1></div><div className="top-actions"><button className="icon-button theme-toggle" onClick={() => setDark(v => !v)} aria-label="Toggle color theme">{dark ? <Sun size={18} /> : <Moon size={18} />}</button><button className="icon-button notification-button" onClick={() => notify('You’re all caught up.')} aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button><Avatar initials="YO" small /></div></header>

        {active === 'Profile' ? <section className="profile-view"><div className="profile-hero"><Avatar initials="YO" /><div><span className="eyebrow">YOUR PROFILE</span><h2>Your space, your pace.</h2><p>Your activity and saved things are yours to manage.</p></div></div><div className="profile-stats"><div><strong>{Object.values(liked).filter(Boolean).length}</strong><span>things you liked</span></div><div><strong>{Object.values(saved).filter(Boolean).length}</strong><span>saved for later</span></div><div><strong>{following ? 1 : 0}</strong><span>creators followed</span></div></div><div className="settings-card"><div><div className="settings-icon"><SlidersHorizontal size={18} /></div><div><strong>Your recommendations</strong><p>Choose what informs your feed. Nothing is hidden behind a streak.</p></div></div><button className="text-button" onClick={() => setShowControls(v => !v)}>{showControls ? 'Done' : 'Manage'} <ChevronRight size={16} /></button></div>{showControls && <div className="preferences-panel"><h3>Feed preferences</h3><p>Recommendations use the interests you choose—not how long you look at something.</p><div className="preference-chips"><button className="selected-chip">Design <Check size={13} /></button><button className="selected-chip">Slow living <Check size={13} /></button><button className="chip">Food & drink</button><button className="chip">Outdoors</button></div><button className="quiet-button" onClick={() => notify('Your feed preferences have been reset.')}>Reset my recommendations</button></div>}</section> : <>
          <div className="feed-toolbar"><div className="feed-tabs"><button className={active === 'Home' ? 'feed-tab active-tab' : 'feed-tab'} onClick={() => setActive('Home')}>For you</button><button className={active === 'Discover' ? 'feed-tab active-tab' : 'feed-tab'} onClick={() => setActive('Discover')}>Following</button></div><label className="search-box"><Search size={16} /><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a little inspiration" /><button className="filter-trigger" onClick={() => setShowControls(v => !v)} aria-label="Feed settings"><SlidersHorizontal size={16} /></button></label></div>
          {showControls && <div className="inline-preferences"><div><strong>Your feed, your call.</strong><span>Recommendations are based on selected interests. Adjust them anytime.</span></div><button onClick={() => { setShowControls(false); notify('You’re seeing a balanced mix of your interests.'); }}>Got it</button></div>}
          {active === 'Discover' && <div className="discover-banner"><div className="discover-art"><Sparkles size={23} /></div><div><span className="eyebrow">A PLACE TO WANDER</span><strong>Find people and ideas you didn’t know you needed.</strong></div><button className="text-button" onClick={() => setFollowing(v => !v)}>{following ? 'Following Maya' : 'Follow Maya'} <ArrowUpRight size={15} /></button></div>}
          <div className="feed-list">{visiblePosts.map(post => <PostCard key={post.id} post={post} liked={!!liked[post.id]} saved={!!saved[post.id]} onLike={() => setLiked(v => ({ ...v, [post.id]: !v[post.id] }))} onSave={() => { setSaved(v => ({ ...v, [post.id]: !v[post.id] })); notify(saved[post.id] ? 'Removed from saved.' : 'Saved for whenever.'); }} onReply={() => notify('Replies are coming soon.')} />)}{visiblePosts.length === 0 && <div className="empty-state"><Search size={24} /><strong>Nothing quite like that yet.</strong><span>Try another search and see where it takes you.</span></div>}</div>
          <div className="end-note"><span className="end-line" /><Leaf size={14} /><span>You’re all caught up. Take your time.</span><span className="end-line" /></div>
        </>}
        <footer className="footer-note">A calmer corner of the internet <span>·</span> <button onClick={() => notify('Your privacy controls are in your profile.')}>Privacy & controls</button></footer>
      </main>

      <nav className="bottom-nav" aria-label="Main navigation">{navItems.map(({ id, icon: Icon }) => <button key={id} className={`bottom-item ${active === id ? 'bottom-selected' : ''} ${id === 'Create' ? 'create-nav' : ''}`} onClick={() => handleNav(id)} aria-label={id}>{id === 'Create' ? <span className="create-circle"><Plus size={23} /></span> : <Icon size={20} strokeWidth={active === id ? 2.4 : 1.8} />}<span>{id}</span></button>)}</nav>
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
      {modal && <CreateModal onClose={() => setModal(false)} onPublish={handlePublish} />}
    </div>
  );
}
