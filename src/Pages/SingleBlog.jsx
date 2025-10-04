import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import blogsData from '../Components/BlogsData';

const BlogPostPage = () => {
  const { id } = useParams();
  const blog = blogsData.find(blog => blog.id === parseInt(id));
  
  if (!blog) {
    return (
      <div className="bg-black text-white py-16 font-['Inter'] min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl font-light mb-4">Blog Post Not Found</h1>
          <p className="text-gray-400 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link 
            to="/blogs" 
            className="inline-block px-6 py-3 bg-yellow-400 text-black font-medium rounded-lg hover:bg-yellow-500 transition-colors duration-300"
          >
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Find related blogs (same category, excluding current blog)
  const relatedBlogs = blogsData
    .filter(b => b.category === blog.category && b.id !== blog.id)
    .slice(0, 3);

  return (
    <div className="bg-black text-white font-['Inter']">
      {/* Blog Header */}
      <div className="relative py-20">
        <div className="absolute inset-0">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="inline-block px-3 py-1 text-xs font-semibold text-yellow-400 bg-yellow-400/10 rounded-full mb-4">
            {blog.category}
          </div>
          <h1 className="text-4xl md:text-5xl font-light mb-6">{blog.title}</h1>
          <div className="flex flex-wrap justify-center items-center text-sm text-gray-300 gap-6">
            <div className="flex items-center">
              <User className="w-4 h-4 mr-2" />
              <span>{blog.author}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>{new Date(blog.date).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              <span>{blog.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Blog Content */}
      <div className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="prose prose-lg prose-invert max-w-none">
            {blog.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-gray-300 mb-4">{paragraph}</p>
            ))}
          </div>

          {/* Back to Blog Link */}
          <div className="mt-12 pt-6 border-t border-gray-800">
            <Link 
              to="/blogs" 
              className="inline-flex items-center text-yellow-400 hover:text-black hover:bg-white rounded-3xl p-2 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Link>
          </div>
        </div>
      </div>

      {/* Related Blogs */}
      {relatedBlogs.length > 0 && (
        <div className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h2 className="text-3xl font-light mb-12 text-center">
              Related <span className="text-yellow-400 font-medium">Articles</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedBlogs.map(relatedBlog => (
                <div key={relatedBlog.id} className="bg-black rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105">
                  {/* Blog Image */}
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={relatedBlog.image} 
                      alt={relatedBlog.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  
                  {/* Blog Content */}
                  <div className="p-6">
                    {/* Title */}
                    <h3 className="text-lg font-bold mb-3 line-clamp-2">
                      <Link to={`/blog/${relatedBlog.id}`} className="text-white hover:text-yellow-400 transition-colors duration-300">
                        {relatedBlog.title}
                      </Link>
                    </h3>
                    
                    {/* Excerpt */}
                    <p className="text-gray-400 mb-4 line-clamp-2">
                      {relatedBlog.excerpt}
                    </p>
                    
                    {/* Meta Info */}
                    <div className="flex items-center text-sm text-gray-500">
                      <div className="flex items-center mr-4">
                        <Calendar className="w-4 h-4 mr-1" />
                        <span>{new Date(relatedBlog.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        <span>{relatedBlog.readTime}</span>
                      </div>
                    </div>
                    
                    {/* Read More Link */}
                    <Link 
                      to={`/blog/${relatedBlog.id}`} 
                      className="inline-block mt-4 text-yellow-400 hover:text-black hover:bg-white rounded-3xl p-2 font-medium transition-colors duration-300"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogPostPage;