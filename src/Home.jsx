import React from 'react';

const Home = ({blogs}) => {
    return (
        <div style={{ padding: '2rem', textAlign: 'center' }}>
            <h1>Welcome to the Homepage</h1>
            <p>This is the main landing page of the Router-Test application.</p>
            <div className="home">
                <h2>All Blogs</h2>
                {blogs.length === 0 && <p>No blogs yet. Try creating one!</p>}
                {blogs.map((blog, index) => (
                    <div className="blog-preview" key={index}>
                    <h3>{blog.title}</h3>
                    <p><strong>Author:</strong> {blog.author}</p>
                    <p>{blog.body}</p>
            </div>
      ))}
    </div>
        </div>
    );
};

export default Home;