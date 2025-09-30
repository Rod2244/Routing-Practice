import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Create = ({ setBlogs }) => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("Anonymous");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const blog = { title, body, author };

    setBlogs(prev => [...prev, blog]); // ✅ add blog to state
    navigate("/"); // ✅ redirect back to homepage
  };

  return (
    <div className="create">
      <h2>Add a New Blog</h2>
      <form onSubmit={handleSubmit}>
        <label>Blog title:</label>
        <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} />

        <label>Blog body:</label>
        <textarea required value={body} onChange={(e) => setBody(e.target.value)}></textarea>

        <label>Blog author:</label>
        <select value={author} onChange={(e) => setAuthor(e.target.value)}>
          <option value="Anonymous">Anonymous</option>
          <option value="Phoenix">Phoenix</option>
          <option value="Guest">Guest</option>
        </select>

        <button>Add Blog</button>
      </form>
    </div>
  );
};

export default Create;
