
import { useState, useEffect } from "react";
import "./App.css";

const initialPosts = [
  {
    id: 1,
    title: "The Art of Living a Creative Life",
    category: "Lifestyle",
    author: "Alex Morgan",
    date: "Dec 08, 2026",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
    content: "Creativity is not just about making art. It is about finding new ways to see the world around us. A creative life begins with curiosity, experimentation and the courage to try something new."
  },
  {
    id: 2,
    title: "Building Better Digital Experiences",
    category: "Technology",
    author: "Sarah Wilson",
    date: "Dec 06, 2026",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
    content: "Great digital experiences are built around people. Good design, thoughtful interactions and simple interfaces can make technology more useful and enjoyable."
  },
  {
    id: 3,
    title: "Exploring the Beauty of Nature",
    category: "Travel",
    author: "James Cooper",
    date: "Dec 04, 2026",
    image: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900",
    content: "Travel allows us to discover new places, cultures and perspectives. Sometimes the most beautiful experiences come from slowing down and enjoying nature."
  },
  {
    id: 4,
    title: "Simple Habits for a Better Day",
    category: "Lifestyle",
    author: "Emma Davis",
    date: "Dec 02, 2026",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900",
    content: "Small daily habits can create meaningful changes. Start your morning with intention, stay organized and make time for the things that matter."
  }
];

function App() {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("blogify-posts");
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  const [form, setForm] = useState({
    title: "",
    category: "Technology",
    author: "",
    image: "",
    content: ""
  });

  useEffect(() => {
    localStorage.setItem("blogify-posts", JSON.stringify(posts));
  }, [posts]);

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || post.category === category;
    return matchesSearch && matchesCategory;
  });

  const openCreateForm = () => {
    setEditingId(null);
    setForm({
      title: "",
      category: "Technology",
      author: "",
      image: "",
      content: ""
    });
    setShowForm(true);
  };

  const openEditForm = (post) => {
    setEditingId(post.id);
    setForm({
      title: post.title,
      category: post.category,
      author: post.author,
      image: post.image,
      content: post.content
    });
    setSelectedPost(null);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.author.trim() || !form.content.trim()) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingId) {
      setPosts(posts.map(post =>
        post.id === editingId ? { ...post, ...form } : post
      ));
    } else {
      const newPost = {
        id: Date.now(),
        ...form,
        image: form.image.trim() || "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900",
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric"
        })
      };
      setPosts([newPost, ...posts]);
    }

    setShowForm(false);
    setEditingId(null);
  };

  const deletePost = (id) => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      setPosts(posts.filter(post => post.id !== id));
      setSelectedPost(null);
    }
  };

  return (
    <div className="app">
      <header className="navbar">
        <div className="logo">blog<span>ify.</span></div>

        <nav>
          <a href="#home">Home</a>
          <a href="#blogs">Explore</a>
          <a href="#about">About</a>
        </nav>

        <button className="write-btn" onClick={openCreateForm}>
          + Write a Blog
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-text">
            <span className="eyebrow">YOUR DAILY DOSE OF INSPIRATION</span>
            <h1>Ideas worth<br /> <span>sharing.</span></h1>
            <p>
              Discover stories, ideas and perspectives from creative minds
              around the world.
            </p>
            <a href="#blogs" className="explore-btn">Explore Articles ↗</a>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1000"
              alt="Writing desk"
            />
            <div className="image-label">Stories that inspire.</div>
          </div>
        </section>

        <section className="blog-section" id="blogs">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR JOURNAL</span>
              <h2>Latest Stories<span>.</span></h2>
              <p>Thoughts, stories and ideas from our community.</p>
            </div>
            <div className="post-count">{posts.length} Articles</div>
          </div>

          <div className="filters">
            <div className="categories">
              {["All", "Technology", "Lifestyle", "Travel"].map(cat => (
                <button
                  key={cat}
                  className={category === cat ? "category active" : "category"}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              className="search"
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="blog-grid">
            {filteredPosts.map(post => (
              <article className="blog-card" key={post.id}>
                <div className="card-image" onClick={() => setSelectedPost(post)}>
                  <img src={post.image} alt={post.title} />
                  <span className="tag">{post.category}</span>
                </div>

                <div className="card-content">
                  <span className="date">{post.date}</span>
                  <h3 onClick={() => setSelectedPost(post)}>{post.title}</h3>
                  <p>{post.content.slice(0, 105)}...</p>

                  <div className="card-footer">
                    <span>By {post.author}</span>
                    <button onClick={() => setSelectedPost(post)}>Read More ↗</button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="empty">
              <h3>No articles found</h3>
              <p>Try another search or category.</p>
            </div>
          )}
        </section>

        <section className="newsletter" id="about">
          <span className="eyebrow">STAY INSPIRED</span>
          <h2>Good stories deserve<br />to be shared.</h2>
          <p>Explore fresh ideas and perspectives with Blogify.</p>
          <button onClick={openCreateForm}>Share Your Story ↗</button>
        </section>
      </main>

      <footer>
        <div className="logo">blog<span>ify.</span></div>
        <p>© 2026 Blogify. Made for curious minds.</p>
      </footer>

      {showForm && (
        <div className="overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="eyebrow">YOUR STORY STARTS HERE</span>
                <h2>{editingId ? "Edit Article" : "Create Article"}</h2>
              </div>
              <button className="close" onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Blog Title *</label>
              <input
                type="text"
                placeholder="Enter an interesting title"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
                required
              />

              <div className="form-row">
                <div>
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={e => setForm({ ...form, category: e.target.value })}
                  >
                    <option>Technology</option>
                    <option>Lifestyle</option>
                    <option>Travel</option>
                  </select>
                </div>
                <div>
                  <label>Author *</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.author}
                    onChange={e => setForm({ ...form, author: e.target.value })}
                    required
                  />
                </div>
              </div>

              <label>Image URL</label>
              <input
                type="url"
                placeholder="https://example.com/image.jpg"
                value={form.image}
                onChange={e => setForm({ ...form, image: e.target.value })}
              />

              <label>Blog Content *</label>
              <textarea
                rows="6"
                placeholder="Write your story here..."
                value={form.content}
                onChange={e => setForm({ ...form, content: e.target.value })}
                required
              />

              <button className="submit-btn" type="submit">
                {editingId ? "Save Changes" : "Publish Article"} ↗
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedPost && (
        <div className="overlay" onClick={() => setSelectedPost(null)}>
          <div className="article-modal" onClick={e => e.stopPropagation()}>
            <button className="close article-close" onClick={() => setSelectedPost(null)}>×</button>
            <img src={selectedPost.image} alt={selectedPost.title} />
            <div className="article-body">
              <span className="tag">{selectedPost.category}</span>
              <span className="date">{selectedPost.date} · By {selectedPost.author}</span>
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.content}</p>
              <div className="article-actions">
                <button onClick={() => openEditForm(selectedPost)}>Edit Article</button>
                <button className="delete-btn" onClick={() => deletePost(selectedPost.id)}>Delete Article</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
