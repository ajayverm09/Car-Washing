import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Clock, ChevronRight } from 'lucide-react';
import blogsData from '../Components/BlogsData';

// BlogHero Component
const BlogHero = () => {
  return (
    <div className="relative bg-black text-white py-20 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        {/* Background image - using a different image suitable for blogs */}
        <div className="absolute inset-0 bg-cover bg-center bg-[url('https://images.pexels.com/photos/6873010/pexels-photo-6873010.jpeg')]"></div>
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/70"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Breadcrumb */}
          <div className="flex items-center justify-center text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4 mx-2" />
            <span className="text-yellow-400">Blog</span>
          </div>
          
          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl font-light mb-6">
            Our <span className="text-yellow-400 font-medium">Blog</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-8">
            Discover the latest automotive tips, industry news, and expert insights from our team.
          </p>
          
          {/* Divider */}
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-10"></div>
          
          {/* Description */}
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 text-lg">
            Stay updated with our comprehensive collection of articles covering car maintenance, detailing techniques, product reviews, and everything in between. Our blog is your go-to resource for all things automotive care.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/blog/latest" 
              className="px-8 py-3 bg-yellow-400 text-black font-medium rounded-lg hover:bg-yellow-500 transition-colors duration-300 inline-flex items-center justify-center"
            >
              Latest Posts
            </Link>
            <Link 
              to="/blog/categories" 
              className="px-8 py-3 bg-transparent border border-yellow-400 text-yellow-400 font-medium rounded-lg hover:bg-yellow-400 hover:text-black transition-colors duration-300 inline-flex items-center justify-center"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-16 h-16 rounded-full border-4 border-yellow-400/20"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 rounded-full border-4 border-yellow-400/20"></div>
    </div>
  );
};

const BlogsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Get unique categories and limit to 5
  const allCategories = [...new Set(blogsData.map(blog => blog.category))];
  const categories = ['All', ...allCategories.slice(0, 4)]; // Show 'All' + 4 more categories = 5 total
  
  // Filter blogs based on category and search term
  const filteredBlogs = blogsData.filter(blog => {
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-black text-white font-['Inter']">
      {/* Blog Hero Section */}
      <BlogHero />
      
      {/* Blog Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Search and Filter */}
        <div className="mb-12 flex flex-col md:flex-row justify-between gap-6">
          <div className="w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search blogs..."
              className="w-full px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg text-white focus:outline-none focus:border-yellow-400 transition-colors duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-colors duration-300 ${
                  selectedCategory === category
                    ? 'bg-yellow-400 text-black'
                    : 'bg-gray-900 text-gray-300 hover:bg-yellow-400 hover:text-black'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBlogs.length > 0 ? (
            filteredBlogs.map(blog => (
              <div key={blog.id} className="bg-gray-900 rounded-xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-105 group">
                {/* Blog Image - Now clickable */}
                <div className="h-48 overflow-hidden">
                  <Link to={`/blog/${blog.id}`}>
                    <img 
                      src={blog.image} 
                      alt={blog.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 cursor-pointer"
                    />
                  </Link>
                </div>
                
                {/* Blog Content */}
                <div className="p-6">
                  {/* Category */}
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-yellow-400 bg-yellow-400/10 rounded-full mb-3">
                    {blog.category}
                  </span>
                  
                  {/* Title - Changes color on card hover */}
                  <h2 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-yellow-400 transition-colors duration-300">
                    <Link to={`/blog/${blog.id}`} className="text-white hover:text-yellow-400 transition-colors duration-300">
                      {blog.title}
                    </Link>
                  </h2>
                  
                  {/* Excerpt */}
                  <p className="text-gray-400 mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  
                  {/* Meta Info */}
                  <div className="flex items-center text-sm text-gray-500">
                    <div className="flex items-center mr-4">
                      <User className="w-4 h-4 mr-1" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center mr-4">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{new Date(blog.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>
                  
                  {/* Read More Link */}
                  <Link 
                    to={`/blog/${blog.id}`} 
                    className="inline-block mt-4 text-yellow-400  hover:bg-white hover:text-black p-2 rounded-3xl font-medium transition-colors duration-300"
                  >
                    Read More →
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 text-center py-12">
              <h3 className="text-xl font-medium text-gray-300 mb-2">No blogs found</h3>
              <p className="text-gray-500">Try adjusting your search or filter criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BlogsPage;