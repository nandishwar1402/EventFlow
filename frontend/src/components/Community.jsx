
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Users,
  MessageCircle,
  Heart,
  Send,
  Search,
  TrendingUp,
  Plus,
  Hash,
  Sparkles,
  X,
  ArrowUpRight,
  ArrowRight,
  Clock3,
  Flame,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
  PenLine,
  CheckCircle2,
} from "lucide-react";

const initialPosts = [
  {
    id: 1,
    author: "Aarav Sharma",
    role: "Event Organizer",
    category: "Technology",
    time: "2 hours ago",
    title: "Ideas for our next tech meetup",
    content:
      "I'm planning a technology meetup next month. What topics would you like to explore? AI, web development or cloud computing?",
    likes: 24,
    comments: 8,
  },
  {
    id: 2,
    author: "Meera Kapoor",
    role: "Community Member",
    category: "Music",
    time: "5 hours ago",
    title: "Looking forward to the next music event!",
    content:
      "The music events on EventFlow have been amazing. Would love to see more live band performances and acoustic sessions.",
    likes: 18,
    comments: 5,
  },
  {
    id: 3,
    author: "Rohan Verma",
    role: "Event Organizer",
    category: "Art",
    time: "Yesterday",
    title: "Creative workshop collaboration",
    content:
      "Looking for artists and designers interested in collaborating on a creative workshop. Let's share ideas and build something interesting.",
    likes: 32,
    comments: 12,
  },
];

const topics = [
  { name: "Technology", posts: 128, color: "purple" },
  { name: "Music", posts: 96, color: "pink" },
  { name: "Art", posts: 74, color: "gold" },
  { name: "Education", posts: 52, color: "green" },
];

const categories = [
  "All",
  "Technology",
  "Music",
  "Art",
  "Education",
];

const categoryOptions = categories.filter(
  (category) => category !== "All"
);

export default function Community() {
  const [posts, setPosts] = useState(initialPosts);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [newPost, setNewPost] = useState("");
  const [postTitle, setPostTitle] = useState("");
  const [postCategory, setPostCategory] = useState("Technology");
  const [likedPosts, setLikedPosts] = useState([]);
  const [showComposer, setShowComposer] = useState(false);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" ||
        post.category === activeCategory;

      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const totalLikes = posts.reduce(
    (total, post) => total + post.likes,
    0
  );

  const handleLike = (id) => {
    const alreadyLiked = likedPosts.includes(id);

    setLikedPosts((previous) =>
      alreadyLiked
        ? previous.filter((postId) => postId !== id)
        : [...previous, id]
    );
  };

  const handleCreatePost = (event) => {
    event.preventDefault();

    if (!postTitle.trim() || !newPost.trim()) return;

    const post = {
      id: Date.now(),
      author: "Nandishwar",
      role: "Event Organizer",
      category: postCategory,
      time: "Just now",
      title: postTitle.trim(),
      content: newPost.trim(),
      likes: 0,
      comments: 0,
    };

    setPosts((previous) => [post, ...previous]);
    setPostTitle("");
    setNewPost("");
    setPostCategory("Technology");
    setShowComposer(false);
    setActiveCategory("All");
    setSearchQuery("");
  };

  const closeComposer = () => {
    setShowComposer(false);
    setPostTitle("");
    setNewPost("");
    setPostCategory("Technology");
  };

  return (
    <motion.main
      className="community-page"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* HEADER */}
      <header className="community-heading">
        <div>
          <span className="community-eyebrow">
            <Sparkles size={14} />
            THE EVENTFLOW NETWORK
          </span>

          <h1>
            Ideas become <span>experiences.</span>
          </h1>

          <p>
            A place to connect with people, exchange ideas
            and create something meaningful together.
          </p>
        </div>

        <button
          type="button"
          className="community-create-button"
          onClick={() => setShowComposer(true)}
        >
          <Plus size={17} />
          Start a discussion
        </button>
      </header>

      {/* STATS */}
      <section className="community-stats">
        <div className="community-stat-card">
          <div className="community-stat-icon">
            <Users size={21} />
          </div>

          <div className="community-stat-info">
            <span>Community Members</span>
            <h2>2,450</h2>
            <small>
              <span className="stat-live-dot" />
              Growing together
            </small>
          </div>

          <span className="community-stat-index">01</span>
        </div>

        <div className="community-stat-card">
          <div className="community-stat-icon">
            <MessageCircle size={21} />
          </div>

          <div className="community-stat-info">
            <span>Discussions</span>
            <h2>{128 + posts.length}</h2>
            <small>Community conversations</small>
          </div>

          <span className="community-stat-index">02</span>
        </div>

        <div className="community-stat-card">
          <div className="community-stat-icon">
            <Heart size={21} />
          </div>

          <div className="community-stat-info">
            <span>Total Reactions</span>
            <h2>{totalLikes + likedPosts.length}</h2>
            <small>Shared appreciation</small>
          </div>

          <span className="community-stat-index">03</span>
        </div>
      </section>

      {/* CREATE POST */}
      <AnimatePresence>
        {showComposer && (
          <motion.form
            className="community-composer"
            initial={{ opacity: 0, y: -15, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            transition={{ duration: 0.3 }}
            onSubmit={handleCreatePost}
          >
            <div className="composer-heading">
              <div>
                <span className="composer-eyebrow">
                  <PenLine size={13} />
                  YOUR VOICE MATTERS
                </span>

                <h2>Start a discussion</h2>
                <p>Share something worth talking about.</p>
              </div>

              <button
                type="button"
                className="composer-close"
                aria-label="Close composer"
                onClick={closeComposer}
              >
                <X size={19} />
              </button>
            </div>

            <div className="composer-field">
              <label htmlFor="community-post-title">
                DISCUSSION TITLE
              </label>

              <input
                id="community-post-title"
                type="text"
                placeholder="Give your discussion a title..."
                value={postTitle}
                maxLength={100}
                onChange={(event) =>
                  setPostTitle(event.target.value)
                }
                required
              />

              <span className="composer-character-count">
                {postTitle.length}/100
              </span>
            </div>

            <div className="composer-field">
              <label htmlFor="community-post-category">
                CHOOSE A TOPIC
              </label>

              <select
                id="community-post-category"
                value={postCategory}
                onChange={(event) =>
                  setPostCategory(event.target.value)
                }
              >
                {categoryOptions.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div className="composer-field">
              <label htmlFor="community-post-content">
                YOUR MESSAGE
              </label>

              <textarea
                id="community-post-content"
                placeholder="Share your thoughts with the community..."
                value={newPost}
                onChange={(event) =>
                  setNewPost(event.target.value)
                }
                maxLength={1000}
                rows={5}
                required
              />

              <span className="composer-character-count">
                {newPost.length}/1000
              </span>
            </div>

            <div className="composer-actions">
              <span>
                <ShieldCheck size={14} />
                Keep conversations respectful.
              </span>

              <button
                type="submit"
                className="community-submit"
                disabled={!postTitle.trim() || !newPost.trim()}
              >
                Publish discussion
                <Send size={15} />
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <div className="community-layout">
        <section className="community-feed">
          <div className="community-feed-heading">
            <div>
              <span className="feed-eyebrow">
                DISCOVER & CONNECT
              </span>

              <h2>Community Feed</h2>

              <p>
                Discover what everyone is talking about.
              </p>
            </div>

            <div className="community-feed-count">
              <span>{filteredPosts.length}</span>
              DISCUSSIONS
            </div>
          </div>

          {/* SEARCH */}
          <div className="community-search">
            <Search size={17} />

            <input
              type="search"
              placeholder="Search discussions, people or topics..."
              value={searchQuery}
              onChange={(event) =>
                setSearchQuery(event.target.value)
              }
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* CATEGORY FILTERS */}
          <div className="community-filters">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* POSTS */}
          <div className="community-posts">
            <AnimatePresence mode="popLayout">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => {
                  const isLiked = likedPosts.includes(post.id);

                  return (
                    <motion.article
                      key={post.id}
                      className="community-post"
                      layout
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="post-header">
                        <div className="post-avatar">
                          {post.author.charAt(0).toUpperCase()}
                        </div>

                        <div className="post-author">
                          <strong>{post.author}</strong>

                          <span>
                            {post.role}
                            <span className="post-dot">·</span>
                            <Clock3 size={11} />
                            {post.time}
                          </span>
                        </div>

                        <span className="post-category">
                          <Hash size={12} />
                          {post.category}
                        </span>
                      </div>

                      <div className="post-content">
                        <h3>{post.title}</h3>
                        <p>{post.content}</p>
                      </div>

                      <div className="post-actions">
                        <button
                          type="button"
                          className={`post-like-button ${
                            isLiked ? "liked" : ""
                          }`}
                          onClick={() => handleLike(post.id)}
                          aria-label={
                            isLiked ? "Unlike post" : "Like post"
                          }
                        >
                          <Heart
                            size={17}
                            fill={
                              isLiked ? "currentColor" : "none"
                            }
                          />
                          {post.likes + (isLiked ? 1 : 0)}
                          <span>Likes</span>
                        </button>

                        <span className="post-comment-count">
                          <MessageCircle size={16} />
                          {post.comments} comments
                        </span>

                        <span className="post-discussion-label">
                          DISCUSSION
                          <ArrowUpRight size={13} />
                        </span>
                      </div>
                    </motion.article>
                  );
                })
              ) : (
                <motion.div
                  className="community-empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="community-empty-icon">
                    <MessageSquare size={25} />
                  </div>

                  <h3>No discussions found</h3>

                  <p>
                    Try another category or search term to
                    discover more conversations.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory("All");
                      setSearchQuery("");
                    }}
                  >
                    Clear filters
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="community-sidebar">
          <div className="trending-card">
            <div className="trending-heading">
              <div className="trending-heading-icon">
                <Flame size={18} />
              </div>

              <div>
                <span>WHAT'S POPULAR</span>
                <h3>Trending Topics</h3>
              </div>
            </div>

            {topics.map((topic, index) => (
              <button
                type="button"
                key={topic.name}
                className={`trending-topic ${topic.color}`}
                onClick={() => {
                  setActiveCategory(topic.name);
                  setSearchQuery("");
                }}
              >
                <div className="trending-topic-number">
                  0{index + 1}
                </div>

                <div className="trending-topic-info">
                  <strong>#{topic.name}</strong>
                  <span>{topic.posts} discussions</span>
                </div>

                <ChevronRight size={16} />
              </button>
            ))}

            <div className="trending-footer">
              <TrendingUp size={14} />
              Popular community interests
            </div>
          </div>

          {/* GUIDELINES */}
          <div className="community-guidelines">
            <div className="guidelines-icon">
              <Sparkles size={20} />
            </div>

            <span className="guidelines-eyebrow">
              OUR COMMUNITY VALUES
            </span>

            <h3>
              Good conversations create great experiences.
            </h3>

            <p>
              Share useful ideas, respect different opinions
              and help make every event experience better.
            </p>

            <div className="guidelines-divider" />

            <div className="guidelines-point">
              <CheckCircle2 size={15} />
              <span>Be respectful and constructive</span>
            </div>

            <div className="guidelines-point">
              <CheckCircle2 size={15} />
              <span>Share ideas that add value</span>
            </div>

            <div className="guidelines-point">
              <CheckCircle2 size={15} />
              <span>Encourage collaboration</span>
            </div>
          </div>

          <div className="community-sidebar-note">
            <span>EVENTFLOW</span>
            <p>
              Bringing people together, one experience at a time.
            </p>
          </div>
        </aside>
      </div>

      {/* FOOTER */}
      <footer className="community-footer">
        <span>EVENTFLOW / COMMUNITY</span>
        <span>BETTER TOGETHER.</span>
      </footer>
    </motion.main>
  );
}
