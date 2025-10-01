const BlogDetails = ({blogs}) => {
    return ( 
        <div className="blog-details" >
            <h2>Blog details</h2>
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
}

export default BlogDetails;