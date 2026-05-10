import { useState } from "react";
import Icon from "@/components/ui/icon";

const EAGLE_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/ba72009a-a048-40a0-a1eb-9ce0dae32d6e.jpg";
const WOLF_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/a87dd5de-6b08-41f8-b840-c5b48247f4cd.jpg";
const BEAR_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/565e93d8-1405-4b1a-97f2-e2472880c02c.jpg";
const LEOPARD_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/62dd1ff2-4c7c-4b4e-bd86-c05a6c1d29a0.jpg";
const WHALE_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/0e40944c-aa95-482a-bc43-54699725f465.jpg";
const OWL_IMG = "https://cdn.ezst.app/projects/96d725c3-de16-427f-9283-0c5c3d330c6c/files/46f0c52d-5487-41f4-beef-90f9fd6f7456.jpg";

const GALLERY_PHOTOS = [
  {
    id: 1,
    src: EAGLE_IMG,
    title: "Golden Eagle at Dawn",
    author: "Marcus Webb",
    location: "Scottish Highlands",
    likes: 342,
    comments: [
      { id: 1, author: "Elena R.", text: "Absolutely breathtaking capture! The light here is extraordinary.", time: "2h ago" },
      { id: 2, author: "James O.", text: "You can almost feel the wind. Masterful shot.", time: "5h ago" },
    ],
  },
  {
    id: 2,
    src: WOLF_IMG,
    title: "Winter Pack",
    author: "Sofia Crane",
    location: "Yellowstone, USA",
    likes: 518,
    comments: [
      { id: 1, author: "Tomás V.", text: "The golden light against the snow is perfect. How long did you wait?", time: "1h ago" },
      { id: 2, author: "Nora S.", text: "Wolves in their element — this is what wildlife photography is all about.", time: "3h ago" },
    ],
  },
  {
    id: 3,
    src: BEAR_IMG,
    title: "The Great Catch",
    author: "Kenji Mori",
    location: "Katmai, Alaska",
    likes: 631,
    comments: [
      { id: 1, author: "Lila F.", text: "Caught this exact moment! The spray of water is unreal.", time: "4h ago" },
      { id: 2, author: "Ravi K.", text: "Bears in salmon season are pure power and grace.", time: "6h ago" },
    ],
  },
  {
    id: 4,
    src: LEOPARD_IMG,
    title: "Above the Savanna",
    author: "Amara Diallo",
    location: "Serengeti, Tanzania",
    likes: 784,
    comments: [
      { id: 1, author: "Chen W.", text: "Leopards own the trees. This framing is perfect.", time: "2h ago" },
    ],
  },
  {
    id: 5,
    src: WHALE_IMG,
    title: "The Breach",
    author: "Isabel Torres",
    location: "Baja California, Mexico",
    likes: 1102,
    comments: [
      { id: 1, author: "Oscar B.", text: "I gasped when I saw this. What a moment to witness.", time: "1h ago" },
      { id: 2, author: "Hana M.", text: "The scale of this is just incomprehensible. Stunning.", time: "3h ago" },
      { id: 3, author: "Lars E.", text: "How many hours did you spend at sea waiting for this?", time: "5h ago" },
    ],
  },
  {
    id: 6,
    src: OWL_IMG,
    title: "Silent Witness",
    author: "Priya Nair",
    location: "Lapland, Finland",
    likes: 445,
    comments: [
      { id: 1, author: "Amara D.", text: "Those eyes — they look straight through you.", time: "30m ago" },
    ],
  },
  {
    id: 7,
    src: EAGLE_IMG,
    title: "Silent Sentinel",
    author: "Lars Erikson",
    location: "Himalayas, India",
    likes: 289,
    comments: [],
  },
  {
    id: 8,
    src: WOLF_IMG,
    title: "Forest Dusk",
    author: "Sofia Crane",
    location: "Lapland, Finland",
    likes: 401,
    comments: [
      { id: 1, author: "James O.", text: "The composition is incredible — nature as a painting.", time: "30m ago" },
    ],
  },
];

type Section = "home" | "gallery";

export default function Index() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [openPhotoId, setOpenPhotoId] = useState<number | null>(null);
  const [comments, setComments] = useState<Record<number, { id: number; author: string; text: string; time: string }[]>>(
    Object.fromEntries(GALLERY_PHOTOS.map((p) => [p.id, p.comments]))
  );
  const [commentInputs, setCommentInputs] = useState<Record<number, string>>({});
  const [likes, setLikes] = useState<Record<number, number>>(
    Object.fromEntries(GALLERY_PHOTOS.map((p) => [p.id, p.likes]))
  );
  const [liked, setLiked] = useState<Record<number, boolean>>({});

  const handleLike = (id: number) => {
    setLiked((prev) => ({ ...prev, [id]: !prev[id] }));
    setLikes((prev) => ({ ...prev, [id]: prev[id] + (liked[id] ? -1 : 1) }));
  };

  const handleComment = (photoId: number) => {
    const text = commentInputs[photoId]?.trim();
    if (!text) return;
    const newComment = { id: Date.now(), author: "You", text, time: "just now" };
    setComments((prev) => ({ ...prev, [photoId]: [newComment, ...(prev[photoId] || [])] }));
    setCommentInputs((prev) => ({ ...prev, [photoId]: "" }));
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--earth-cream)" }}>
      {/* NAV */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5"
        style={{ background: "rgba(44,24,16,0.92)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🦅</span>
          <span className="font-display text-2xl font-bold tracking-wide" style={{ color: "var(--earth-warm)" }}>
            WildLens
          </span>
        </div>
        <div className="flex items-center gap-8">
          <button
            onClick={() => setActiveSection("home")}
            className={`nav-link ${activeSection === "home" ? "active" : ""}`}
          >
            Home
          </button>
          <button
            onClick={() => setActiveSection("gallery")}
            className={`nav-link ${activeSection === "gallery" ? "active" : ""}`}
          >
            Gallery
          </button>
        </div>
        <button
          className="font-body text-xs font-semibold uppercase tracking-widest px-5 py-2.5 rounded transition-all hover:opacity-90"
          style={{ background: "var(--earth-warm)", color: "var(--earth-dark)" }}
        >
          Join Community
        </button>
      </nav>

      {/* HOME SECTION */}
      {activeSection === "home" && (
        <section className="relative min-h-screen flex flex-col">
          {/* Hero */}
          <div className="relative flex items-end overflow-hidden" style={{ minHeight: "90vh" }}>
            <img
              src={EAGLE_IMG}
              alt="Hero wildlife"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: "center 30%" }}
            />
            <div
              className="absolute inset-0"
              style={{ background: "linear-gradient(to top, rgba(44,24,16,0.92) 0%, rgba(44,24,16,0.3) 50%, rgba(44,24,16,0.05) 100%)" }}
            />
            <div className="relative z-10 px-10 pb-20 max-w-4xl animate-fade-in">
              <div
                className="inline-block mb-6 px-4 py-1.5 text-xs font-body font-semibold uppercase tracking-widest rounded"
                style={{ background: "var(--earth-warm)", color: "var(--earth-dark)" }}
              >
                Featured Shot
              </div>
              <h1
                className="font-display font-bold leading-tight mb-6"
                style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)", color: "var(--earth-cream)" }}
              >
                Where Nature<br />
                <em>Tells Its Story</em>
              </h1>
              <p
                className="font-body font-light text-lg max-w-xl mb-10 leading-relaxed"
                style={{ color: "rgba(245,237,224,0.78)" }}
              >
                A community of passionate wildlife photographers sharing moments from the untouched corners of our world.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => setActiveSection("gallery")}
                  className="font-body font-semibold uppercase tracking-widest text-sm px-8 py-3.5 rounded transition-all hover:scale-105"
                  style={{ background: "var(--earth-warm)", color: "var(--earth-dark)" }}
                >
                  Explore Gallery
                </button>
                <button
                  className="font-body font-semibold uppercase tracking-widest text-sm px-8 py-3.5 rounded transition-all border"
                  style={{ borderColor: "rgba(245,237,224,0.4)", color: "var(--earth-cream)" }}
                >
                  Share Your Photo
                </button>
              </div>
            </div>
          </div>

          {/* Stats bar */}
          <div className="py-10 px-10" style={{ background: "var(--earth-dark)" }}>
            <div className="max-w-5xl mx-auto grid grid-cols-3 gap-6 text-center">
              {[
                { value: "12,400+", label: "Photos Shared" },
                { value: "3,200+", label: "Photographers" },
                { value: "87", label: "Countries" },
              ].map((stat) => (
                <div key={stat.label} className="animate-fade-in">
                  <div className="font-display text-4xl font-bold mb-1" style={{ color: "var(--earth-warm)" }}>
                    {stat.value}
                  </div>
                  <div className="font-body text-xs uppercase tracking-widest" style={{ color: "rgba(245,237,224,0.5)" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Featured preview */}
          <div className="py-20 px-10 max-w-6xl mx-auto w-full">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: "var(--earth-sage)" }}>
                  Latest captures
                </p>
                <h2 className="font-display text-4xl font-bold" style={{ color: "var(--earth-dark)" }}>
                  Recent Sightings
                </h2>
              </div>
              <button
                onClick={() => setActiveSection("gallery")}
                className="font-body text-sm font-medium flex items-center gap-2 transition-all hover:gap-3"
                style={{ color: "var(--earth-mid)" }}
              >
                View all <Icon name="ArrowRight" size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {GALLERY_PHOTOS.slice(0, 2).map((photo, i) => (
                <div
                  key={photo.id}
                  className="photo-card relative overflow-hidden rounded cursor-pointer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                  onClick={() => { setOpenPhotoId(photo.id); setActiveSection("gallery"); }}
                >
                  <img src={photo.src} alt={photo.title} className="w-full h-72 object-cover" />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-6"
                    style={{ background: "linear-gradient(to top, rgba(44,24,16,0.85) 0%, transparent 60%)" }}
                  >
                    <h3 className="font-display text-xl font-semibold" style={{ color: "var(--earth-cream)" }}>
                      {photo.title}
                    </h3>
                    <p className="font-body text-xs mt-1" style={{ color: "var(--earth-stone)" }}>
                      {photo.author} · {photo.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* GALLERY SECTION */}
      {activeSection === "gallery" && (
        <section className="pt-28 pb-20 px-8 max-w-7xl mx-auto">
          <div className="mb-12 animate-fade-in">
            <p className="font-body text-xs uppercase tracking-widest mb-2" style={{ color: "var(--earth-sage)" }}>
              Community collection
            </p>
            <h2 className="font-display text-5xl font-bold" style={{ color: "var(--earth-dark)" }}>
              Wildlife Gallery
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {GALLERY_PHOTOS.map((photo, i) => (
              <div
                key={photo.id}
                className="animate-fade-in"
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                {/* Photo card */}
                <div
                  className="photo-card overflow-hidden rounded-sm cursor-pointer"
                  style={{ background: "var(--earth-stone)" }}
                  onClick={() => setOpenPhotoId(openPhotoId === photo.id ? null : photo.id)}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="w-full h-72 object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div
                      className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded"
                      style={{ background: "rgba(44,24,16,0.7)", backdropFilter: "blur(8px)" }}
                    >
                      <Icon name="MapPin" size={12} style={{ color: "var(--earth-warm)" }} />
                      <span className="font-body text-xs" style={{ color: "var(--earth-cream)" }}>
                        {photo.location}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-display text-2xl font-semibold" style={{ color: "var(--earth-dark)" }}>
                          {photo.title}
                        </h3>
                        <p className="font-body text-sm mt-0.5" style={{ color: "var(--earth-mid)" }}>
                          by {photo.author}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleLike(photo.id); }}
                          className="flex items-center gap-1.5 transition-all hover:scale-110"
                        >
                          <Icon
                            name="Heart"
                            size={18}
                            style={{ color: liked[photo.id] ? "var(--earth-warm)" : "#9e8c78" }}
                          />
                          <span className="font-body text-sm font-medium" style={{ color: liked[photo.id] ? "var(--earth-warm)" : "#9e8c78" }}>
                            {likes[photo.id]}
                          </span>
                        </button>
                        <div className="flex items-center gap-1.5">
                          <Icon name="MessageCircle" size={18} style={{ color: "#9e8c78" }} />
                          <span className="font-body text-sm" style={{ color: "#9e8c78" }}>
                            {(comments[photo.id] || []).length}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      className="font-body text-xs uppercase tracking-widest flex items-center gap-1.5 transition-all"
                      style={{ color: "var(--earth-mid)" }}
                    >
                      <Icon name={openPhotoId === photo.id ? "ChevronUp" : "ChevronDown"} size={14} />
                      {openPhotoId === photo.id ? "Hide discussion" : "Discuss"}
                    </button>
                  </div>
                </div>

                {/* Comments panel */}
                {openPhotoId === photo.id && (
                  <div
                    className="animate-fade-in rounded-sm mt-1 p-5"
                    style={{ background: "rgba(212,196,168,0.4)", borderTop: "2px solid var(--earth-warm)" }}
                  >
                    {/* Comment input */}
                    <div className="flex gap-3 mb-5">
                      <div
                        className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                        style={{ background: "var(--earth-sage)", color: "var(--earth-dark)" }}
                      >
                        Y
                      </div>
                      <div className="flex-1 flex gap-2">
                        <input
                          className="comment-input flex-1"
                          placeholder="Share your thoughts on this shot..."
                          value={commentInputs[photo.id] || ""}
                          onChange={(e) =>
                            setCommentInputs((prev) => ({ ...prev, [photo.id]: e.target.value }))
                          }
                          onKeyDown={(e) => e.key === "Enter" && handleComment(photo.id)}
                        />
                        <button
                          onClick={() => handleComment(photo.id)}
                          className="px-4 py-2 rounded font-body text-xs font-semibold uppercase tracking-widest transition-all hover:opacity-90"
                          style={{ background: "var(--earth-warm)", color: "var(--earth-dark)" }}
                        >
                          Post
                        </button>
                      </div>
                    </div>

                    {/* Comments list */}
                    <div className="space-y-4">
                      {(comments[photo.id] || []).length === 0 && (
                        <p className="font-body text-sm text-center py-4" style={{ color: "#9e8c78" }}>
                          Be the first to comment on this shot.
                        </p>
                      )}
                      {(comments[photo.id] || []).map((comment) => (
                        <div key={comment.id} className="flex gap-3 animate-fade-in">
                          <div
                            className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                            style={{ background: "var(--earth-mid)", color: "var(--earth-cream)" }}
                          >
                            {comment.author[0]}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-baseline gap-2 mb-1">
                              <span className="font-body text-sm font-semibold" style={{ color: "var(--earth-dark)" }}>
                                {comment.author}
                              </span>
                              <span className="font-body text-xs" style={{ color: "#9e8c78" }}>
                                {comment.time}
                              </span>
                            </div>
                            <p className="font-body text-sm leading-relaxed" style={{ color: "var(--earth-mid)" }}>
                              {comment.text}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="py-12 px-10 text-center" style={{ background: "var(--earth-dark)" }}>
        <div className="font-display text-2xl font-bold mb-2" style={{ color: "var(--earth-warm)" }}>
          🦅 WildLens
        </div>
        <p className="font-body text-xs uppercase tracking-widest" style={{ color: "rgba(245,237,224,0.35)" }}>
          Every frame, a story from the wild
        </p>
      </footer>
    </div>
  );
}