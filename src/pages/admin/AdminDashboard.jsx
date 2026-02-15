import React, { useState, useEffect } from 'react';
import { postService, settingsService, adService, subscriberService, categoryService } from '../../services/api';
import { Plus, Trash2, Edit2, Settings as SettingsIcon, Layout, Megaphone, X, Save, Users, ToggleLeft, ToggleRight, Eye, EyeOff } from 'lucide-react';
import RichTextEditor from '../../components/common/RichTextEditor';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('posts');
    const [posts, setPosts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [ads, setAds] = useState([]);
    const [settings, setSettings] = useState({
        siteTitle: '',
        metaDescription: '',
        analyticsCode: '',
        searchConsoleCode: ''
    });
    const [subscribers, setSubscribers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [isEditMode, setIsEditMode] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');
    const [selectedAdFile, setSelectedAdFile] = useState(null);
    const [adPreview, setAdPreview] = useState('');
    const [editingAd, setEditingAd] = useState(null);
    const [currentPost, setCurrentPost] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        category: '',
        author: 'Admin',
        image: {
            url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620',
            alt: '',
            title: '',
            caption: '',
            seoDescription: ''
        },
        seo: { title: '', description: '', keywords: '' }
    });

    const [newCategory, setNewCategory] = useState('');
    const [newAd, setNewAd] = useState({ imageUrl: '', targetUrl: '', altText: '', position: 'sidebar' });

    const fetchData = async () => {
        try {
            const [p, s, sub, cat, adList] = await Promise.all([
                postService.getAll(),
                settingsService.get(),
                subscriberService.getAll(),
                categoryService.getAll(),
                adService.getAll(null, true)
            ]);
            console.log('Fetched categories:', cat.data);
            setPosts(p.data);
            setSettings(s.data);
            setSubscribers(sub.data);
            setCategories(cat.data);
            setAds(adList.data);
        } catch (err) {
            console.error('Failed to fetch admin data:', err);
            alert('Failed to load admin data. Please check if the backend server is running on port 5000.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreatePost = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();

            // Auto-generate slug if not provided
            const finalSlug = currentPost.slug || currentPost.title.toLowerCase()
                .replace(/ /g, '-')
                .replace(/[^\w-]+/g, '')
                .substring(0, 60);

            // Append all fields to FormData
            formData.append('title', currentPost.title || '');
            formData.append('slug', finalSlug);
            formData.append('excerpt', currentPost.excerpt || '');
            formData.append('content', currentPost.content || '');
            formData.append('category', currentPost.category || 'India');
            formData.append('author', currentPost.author || 'Admin');
            formData.append('imageMetadata', JSON.stringify(currentPost.image || {}));
            formData.append('seo', JSON.stringify(currentPost.seo || {}));

            // Append file if selected
            if (selectedFile) {
                formData.append('image', selectedFile);
            }

            console.log('--- FORM DATA PREVIEW ---');
            for (let [key, value] of formData.entries()) {
                console.log(`${key}:`, value instanceof File ? `File: ${value.name}` : value);
            }

            if (isEditMode) {
                await postService.update(currentPost.slug, formData);
            } else {
                await postService.create(formData);
            }

            setShowModal(false);
            setIsEditMode(false);
            resetCurrentPost();
            fetchData();
        } catch (err) {
            console.error('Error saving post:', err);
            const msg = err.response?.data?.message || err.message;
            alert(isEditMode ? `Failed to update post: ${msg}` : `Failed to create post: ${msg}`);
        }
    };

    const handleEditPost = (post) => {
        // Ensure post has necessary structure for the form
        const normalizedPost = {
            ...post,
            image: post.image && typeof post.image === 'object' ? post.image : {
                url: typeof post.image === 'string' ? post.image : 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620',
                alt: '',
                title: '',
                caption: '',
                seoDescription: ''
            },
            seo: post.seo || { title: '', description: '', keywords: '' }
        };
        setCurrentPost(normalizedPost);
        setIsEditMode(true);
        setShowModal(true);
    };

    const resetCurrentPost = () => {
        setSelectedFile(null);
        setImagePreview('');
        setCurrentPost({
            title: '',
            slug: '',
            excerpt: '',
            content: '',
            category: categories[0]?.name || '',
            author: 'Admin',
            image: {
                url: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620',
                alt: '',
                title: '',
                caption: '',
                seoDescription: ''
            },
            seo: { title: '', description: '', keywords: '' }
        });
    };

    const handleAdFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedAdFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setAdPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCreateCategory = async (e) => {
        e.preventDefault();
        try {
            await categoryService.create(newCategory);
            setNewCategory('');
            fetchData();
        } catch (err) {
            alert('Failed to create category');
        }
    };

    const handleDeleteCategory = async (id) => {
        if (window.confirm('Delete this category?')) {
            try {
                await categoryService.delete(id);
                fetchData();
            } catch (err) {
                alert('Failed to delete category');
            }
        }
    };

    const handleCreateAd = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            let targetUrl = newAd.targetUrl.trim();
            if (!/^https?:\/\//i.test(targetUrl)) {
                targetUrl = `https://${targetUrl}`;
            }
            formData.append('targetUrl', targetUrl);
            formData.append('altText', newAd.altText);
            formData.append('position', newAd.position);

            if (selectedAdFile) {
                formData.append('image', selectedAdFile);
            } else {
                formData.append('imageUrl', newAd.imageUrl);
            }

            if (editingAd) {
                await adService.update(editingAd._id, formData);
            } else {
                await adService.create(formData);
            }

            setNewAd({ imageUrl: '', targetUrl: '', altText: '', position: 'sidebar' });
            setSelectedAdFile(null);
            setAdPreview('');
            setEditingAd(null);
            fetchData();
        } catch (err) {
            alert('Failed to save ad');
        }
    };

    const handleEditAd = (ad) => {
        setEditingAd(ad);
        setNewAd({
            imageUrl: ad.imageUrl,
            targetUrl: ad.targetUrl,
            altText: ad.altText,
            position: ad.position
        });
        setAdPreview(ad.imageUrl);
        setSelectedAdFile(null);
    };

    const handleToggleAd = async (ad) => {
        try {
            const updatedAd = { ...ad, isActive: !ad.isActive };
            await adService.update(ad._id, updatedAd);
            fetchData();
        } catch (err) {
            alert('Failed to update ad status');
        }
    };

    const handleDeleteAd = async (id) => {
        if (window.confirm('Delete this ad?')) {
            try {
                await adService.delete(id);
                fetchData();
            } catch (err) {
                alert('Failed to delete ad');
            }
        }
    };

    const handleUpdateSettings = async (e) => {
        e.preventDefault();
        try {
            await settingsService.update(settings);
            alert('Settings updated successfully');
        } catch (err) {
            alert('Failed to update settings');
        }
    };

    const handleDeletePost = async (slug) => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                await postService.delete(slug);
                fetchData();
            } catch (err) {
                alert('Failed to delete post');
            }
        }
    };

    const handleDeleteSubscriber = async (id) => {
        if (window.confirm('Remove this subscriber?')) {
            try {
                await subscriberService.delete(id);
                fetchData();
            } catch (err) {
                alert('Failed to delete subscriber');
            }
        }
    };

    const handleDownloadSubscribers = () => {
        if (subscribers.length === 0) {
            alert('No subscribers to download');
            return;
        }

        // Create CSV content
        const csvHeader = 'Email,Date Joined\n';
        const csvRows = subscribers.map(sub =>
            `${sub.email},${new Date(sub.date).toLocaleDateString()}`
        ).join('\n');
        const csvContent = csvHeader + csvRows;

        // Create download link
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `subscribers_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="bg-gray-50 dark:bg-gray-900 pt-8 pb-12 transition-colors">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Sidebar */}
                    <aside className="w-full md:w-64 space-y-2">
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${activeTab === 'posts' ? 'bg-red-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <Layout className="w-5 h-5" /> Manage News
                        </button>
                        <button
                            onClick={() => setActiveTab('categories')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${activeTab === 'categories' ? 'bg-red-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <Layout className="w-5 h-5" /> Categories
                        </button>
                        <button
                            onClick={() => setActiveTab('ads')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${activeTab === 'ads' ? 'bg-red-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <Megaphone className="w-5 h-5" /> Ads & Banners
                        </button>
                        <button
                            onClick={() => setActiveTab('subscribers')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${activeTab === 'subscribers' ? 'bg-red-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <Users className="w-5 h-5" /> Subscribers
                        </button>
                        <button
                            onClick={() => setActiveTab('settings')}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-bold transition-all ${activeTab === 'settings' ? 'bg-red-600 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                        >
                            <SettingsIcon className="w-5 h-5" /> SEO & Tracking
                        </button>
                    </aside>

                    {/* Content Area */}
                    <main className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-8">
                        {activeTab === 'posts' && (
                            <div>
                                <div className="flex justify-between items-center mb-8">
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Manage News Posts</h2>
                                    <button
                                        onClick={() => {
                                            resetCurrentPost();
                                            setIsEditMode(false);
                                            setShowModal(true);
                                        }}
                                        className="bg-black dark:bg-red-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-md"
                                    >
                                        <Plus className="w-5 h-5" /> New Article
                                    </button>
                                </div>
                                <div className="space-y-4">
                                    {posts.map(post => (
                                        <div key={post._id} className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                                            <div>
                                                <h3 className="font-bold text-gray-900 dark:text-white">{post.title}</h3>
                                                <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">{post.category} • {new Date(post.publishedAt).toLocaleDateString()}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    className="p-2 text-gray-400 hover:text-blue-500 transition-colors"
                                                    onClick={() => handleEditPost(post)}
                                                    title="Edit post"
                                                >
                                                    <Edit2 className="w-5 h-5" />
                                                </button>
                                                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors" onClick={() => handleDeletePost(post.slug)}>
                                                    <Trash2 className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {posts.length === 0 && <p className="text-gray-500 text-center py-12">No news items found. Start uploading!</p>}
                                </div>
                            </div>
                        )}

                        {activeTab === 'categories' && (
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight mb-8">Manage Categories</h2>
                                <form onSubmit={handleCreateCategory} className="flex gap-4 mb-8">
                                    <input
                                        type="text"
                                        placeholder="New Category Name"
                                        className="flex-1 px-4 py-2 rounded-lg border dark:bg-gray-900"
                                        value={newCategory}
                                        onChange={(e) => setNewCategory(e.target.value)}
                                        required
                                    />
                                    <button type="submit" className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-red-700">Add</button>
                                </form>
                                <div className="space-y-4">
                                    {categories.map(cat => (
                                        <div key={cat.id} className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-700 rounded-xl">
                                            <span className="font-bold text-gray-900 dark:text-white">{cat.name}</span>
                                            <button className="p-2 text-gray-400 hover:text-red-500" onClick={() => handleDeleteCategory(cat.id)}><Trash2 className="w-5 h-5" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeTab === 'ads' && (
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight mb-8">Manage Ads</h2>
                                <form onSubmit={handleCreateAd} className="space-y-4 mb-8 bg-gray-50 dark:bg-gray-900/50 p-6 rounded-xl border border-gray-100 dark:border-gray-800">
                                    <h3 className="text-sm font-black uppercase tracking-widest text-red-600 mb-4">
                                        {editingAd ? 'Edit Advertisement' : 'Create New Advertisement'}
                                    </h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Banner Image</label>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-900 text-sm"
                                                    onChange={handleAdFileChange}
                                                />
                                                <p className="text-[10px] text-gray-500 mt-1">Recommended size depends on position (e.g. 728x90 for Leaderboard)</p>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Or Image URL</label>
                                                <input
                                                    type="text"
                                                    placeholder="https://example.com/banner.jpg"
                                                    className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-900 text-sm"
                                                    value={newAd.imageUrl}
                                                    onChange={(e) => setNewAd({ ...newAd, imageUrl: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-white dark:bg-gray-900">
                                            {adPreview ? (
                                                <div className="relative w-full h-full group">
                                                    <img src={adPreview} alt="Ad Preview" className="w-full h-full object-contain" />
                                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <span className="text-white text-[10px] uppercase font-black tracking-widest">Ad Preview</span>
                                                    </div>
                                                </div>
                                            ) : (
                                                <p className="text-xs text-gray-400 uppercase font-black tracking-widest">Image Preview</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Target URL (Link)</label>
                                            <input
                                                type="text"
                                                placeholder="https://example.com"
                                                className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-900 text-sm"
                                                value={newAd.targetUrl}
                                                onChange={(e) => setNewAd({ ...newAd, targetUrl: e.target.value })}
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">Position</label>
                                            <select
                                                className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-900 text-sm font-bold"
                                                value={newAd.position}
                                                onChange={(e) => setNewAd({ ...newAd, position: e.target.value })}
                                            >
                                                <option value="top-banner">Top Banner (Header Wide)</option>
                                                <option value="leaderboard">Leaderboard (In-page Wide)</option>
                                                <option value="sidebar">Sidebar (Square)</option>
                                                <option value="sidebar-mid">Sidebar Mid (Square)</option>
                                                <option value="mid-content">Mid-Content (Article Flow)</option>
                                                <option value="category-top">Category Top (Header Wide)</option>
                                                <option value="article-top">Article Top (Header Wide)</option>
                                                <option value="article-bottom">Article Bottom (Footer Wide)</option>
                                                <option value="footer-banner">Footer Banner (Bottom Wide)</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="flex gap-4">
                                        <button type="submit" className="flex-1 bg-red-600 text-white py-3 rounded-xl font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg hover:shadow-red-600/20">
                                            {editingAd ? 'Save Changes' : 'Create Advertisement'}
                                        </button>
                                        {editingAd && (
                                            <button
                                                type="button"
                                                onClick={() => { setEditingAd(null); setNewAd({ imageUrl: '', targetUrl: '', altText: '', position: 'sidebar' }); setAdPreview(''); }}
                                                className="px-6 bg-gray-200 dark:bg-gray-800 text-gray-600 dark:text-gray-400 py-3 rounded-xl font-black uppercase tracking-widest hover:bg-gray-300 dark:hover:bg-gray-700 transition-all font-bold"
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </form>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                                    {ads.map(ad => (
                                        <div key={ad._id} className={`group relative bg-white dark:bg-gray-800 border ${ad.isActive ? 'border-gray-100 dark:border-gray-700' : 'border-gray-200 dark:border-gray-700 opacity-60'} rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border-b-4 border-b-gray-200 dark:border-b-gray-900`}>
                                            <div className={`absolute top-2 left-2 ${ad.isActive ? 'bg-black/80' : 'bg-gray-500'} text-white text-[8px] px-2 py-1 rounded font-black uppercase tracking-widest z-10`}>
                                                {ad.isActive ? 'Active' : 'Disabled'}
                                            </div>
                                            <div className="aspect-video bg-gray-100 dark:bg-gray-900 flex items-center justify-center overflow-hidden">
                                                <img src={ad.imageUrl} alt={ad.altText} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                                            </div>
                                            <div className="p-4 flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[10px] font-black uppercase tracking-widest text-red-600 mb-1">{ad.position.replace('-', ' ')}</p>
                                                    <p className="text-[10px] text-gray-400 truncate">{ad.targetUrl}</p>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleToggleAd(ad)}
                                                        className={`p-2 rounded-lg transition-colors border ${ad.isActive ? 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100' : 'bg-gray-50 text-gray-400 border-gray-200 hover:bg-gray-100'}`}
                                                        title={ad.isActive ? "Disable Ad" : "Enable Ad"}
                                                    >
                                                        {ad.isActive ? <ToggleRight className="w-4 h-4" /> : <ToggleLeft className="w-4 h-4" />}
                                                    </button>
                                                    <button
                                                        onClick={() => handleEditAd(ad)}
                                                        className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-400 hover:text-blue-500 rounded-lg transition-colors border border-gray-100 dark:border-gray-700"
                                                    >
                                                        <Edit2 className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDeleteAd(ad._id)}
                                                        className="p-2 bg-gray-50 dark:bg-gray-900 text-gray-400 hover:text-red-500 rounded-lg transition-colors border border-gray-100 dark:border-gray-700"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {ads.length === 0 && (
                                        <div className="col-span-full py-20 text-center bg-gray-50 dark:bg-gray-900/50 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-800">
                                            <p className="text-gray-400 uppercase font-black tracking-widest text-xs italic">No active advertisements. Create your first banner above!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'subscribers' && (
                            <div>
                                <div className="flex justify-between items-center mb-8">
                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight">Mailing List</h2>
                                    <button
                                        onClick={handleDownloadSubscribers}
                                        className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-green-700 transition-all shadow-md"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                        </svg>
                                        Download CSV
                                    </button>
                                </div>
                                <div className="space-y-4">
                                    {subscribers.map(sub => (
                                        <div key={sub.id} className="flex items-center justify-between p-4 border border-gray-100 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                                            <div>
                                                <h3 className="font-bold text-gray-900 dark:text-white">{sub.email}</h3>
                                                <span className="text-xs text-gray-400 font-medium">Joined: {new Date(sub.date).toLocaleDateString()}</span>
                                            </div>
                                            <button
                                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                onClick={() => handleDeleteSubscriber(sub.id)}
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                        </div>
                                    ))}
                                    {subscribers.length === 0 && <p className="text-gray-500 text-center py-12 italic uppercase tracking-widest text-xs font-bold">No subscribers yet.</p>}
                                </div>
                            </div>
                        )}

                        {activeTab === 'settings' && (
                            <div>
                                <h2 className="text-2xl font-black text-gray-900 dark:text-white uppercase tracking-tight mb-8">SEO & Global Tracking</h2>
                                <form className="space-y-6" onSubmit={handleUpdateSettings}>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">SEO Site Title</label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium"
                                                value={settings.siteTitle || ''}
                                                onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
                                            />
                                        </div>
                                        <div className="flex flex-col justify-end">
                                            <div className="bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700 p-4 rounded-xl flex items-center justify-between">
                                                <div>
                                                    <span className="block text-sm font-bold text-gray-900 dark:text-white uppercase tracking-tight">Enable Global Advertisements</span>
                                                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">Toggle all ads on/off across site</span>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => setSettings({ ...settings, adsEnabled: !settings.adsEnabled })}
                                                    className={`w-12 h-6 rounded-full transition-all relative ${settings.adsEnabled ? 'bg-red-600' : 'bg-gray-300 dark:bg-gray-700'}`}
                                                >
                                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${settings.adsEnabled ? 'left-7' : 'left-1'}`} />
                                                </button>
                                            </div>
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Meta Description</label>
                                            <textarea
                                                className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600 transition-all font-medium h-24"
                                                value={settings.metaDescription || ''}
                                                onChange={(e) => setSettings({ ...settings, metaDescription: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="border-t border-gray-100 dark:border-gray-700 pt-6">
                                        <h4 className="font-bold text-gray-900 dark:text-white mb-4">Tracker Codes (Analytics / Search Console)</h4>
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Google Analytics / GTM Code</label>
                                                <textarea
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600 transition-all font-mono text-xs h-24"
                                                    value={settings.analyticsCode || ''}
                                                    onChange={(e) => setSettings({ ...settings, analyticsCode: e.target.value })}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Search Console Verification Meta Tag</label>
                                                <input
                                                    type="text"
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600 transition-all font-mono text-xs"
                                                    value={settings.searchConsoleCode || ''}
                                                    onChange={(e) => setSettings({ ...settings, searchConsoleCode: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <button type="submit" className="bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20 active:scale-95">Save Changes</button>
                                </form>
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Post Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-tight">
                                {isEditMode ? 'Edit Article' : 'Create New Article'}
                            </h3>
                            <button onClick={() => {
                                setShowModal(false);
                                setIsEditMode(false);
                                resetCurrentPost();
                            }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleCreatePost} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold mb-1">Headline</label>
                                <input required type="text" className="w-full px-4 py-2 rounded-lg border dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600" value={currentPost.title} onChange={(e) => setCurrentPost({ ...currentPost, title: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-1">
                                    URL Slug
                                    <span className="text-xs text-gray-500 font-normal ml-2">(Leave empty for auto-generation from title)</span>
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 rounded-lg border dark:bg-gray-900 outline-none focus:ring-2 focus:ring-red-600"
                                    value={currentPost.slug}
                                    onChange={(e) => setCurrentPost({ ...currentPost, slug: e.target.value.toLowerCase().replace(/[^\w-]+/g, '-') })}
                                    placeholder="my-article-slug"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold mb-1">Category</label>
                                    <select className="w-full px-4 py-2 rounded-lg border dark:bg-gray-900" value={currentPost.category} onChange={(e) => setCurrentPost({ ...currentPost, category: e.target.value })}>
                                        {categories.map(cat => (
                                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Author</label>
                                    <input type="text" className="w-full px-4 py-2 rounded-lg border dark:bg-gray-900" value={currentPost.author} onChange={(e) => setCurrentPost({ ...currentPost, author: e.target.value })} />
                                </div>
                            </div>

                            {/* Image Section */}
                            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl space-y-3 border-2 border-gray-200 dark:border-gray-700">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                                    📷 Featured Image
                                </h4>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Upload Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                        onChange={handleFileChange}
                                    />
                                    {imagePreview && (
                                        <div className="mt-2 relative group">
                                            <img src={imagePreview} alt="Preview" className="w-full h-40 object-cover rounded-lg border" />
                                            <button
                                                type="button"
                                                onClick={() => { setSelectedFile(null); setImagePreview(''); }}
                                                className="absolute top-2 right-2 p-1 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Or Image URL</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                        value={currentPost.image?.url || ''}
                                        onChange={(e) => setCurrentPost({ ...currentPost, image: { ...currentPost.image, url: e.target.value } })}
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Alt Text</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                            value={currentPost.image?.alt || ''}
                                            onChange={(e) => setCurrentPost({ ...currentPost, image: { ...currentPost.image, alt: e.target.value } })}
                                            placeholder="Descriptive alt text"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Image Title</label>
                                        <input
                                            type="text"
                                            className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                            value={currentPost.image?.title || ''}
                                            onChange={(e) => setCurrentPost({ ...currentPost, image: { ...currentPost.image, title: e.target.value } })}
                                            placeholder="Image title"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Caption</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                        value={currentPost.image?.caption || ''}
                                        onChange={(e) => setCurrentPost({ ...currentPost, image: { ...currentPost.image, caption: e.target.value } })}
                                        placeholder="Image caption (displayed under image)"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">SEO Description</label>
                                    <textarea
                                        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm h-20"
                                        value={currentPost.image?.seoDescription || ''}
                                        onChange={(e) => setCurrentPost({ ...currentPost, image: { ...currentPost.image, seoDescription: e.target.value } })}
                                        placeholder="SEO description for the image (helps with image search)"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-1">Excerpt (Short Summary)</label>
                                <RichTextEditor
                                    value={currentPost.excerpt}
                                    onChange={(value) => setCurrentPost({ ...currentPost, excerpt: value })}
                                    height="150px"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-1">Article Content</label>
                                <RichTextEditor
                                    value={currentPost.content}
                                    onChange={(value) => setCurrentPost({ ...currentPost, content: value })}
                                    height="400px"
                                />
                            </div>
                            <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl space-y-3">
                                <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400">SEO Settings</h4>
                                <input type="text" className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm" placeholder="SEO Title" value={currentPost.seo?.title || ''} onChange={(e) => setCurrentPost({ ...currentPost, seo: { ...currentPost.seo, title: e.target.value } })} />
                                <textarea className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm" placeholder="SEO Description" value={currentPost.seo?.description || ''} onChange={(e) => setCurrentPost({ ...currentPost, seo: { ...currentPost.seo, description: e.target.value } })} />
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Keywords (comma separated)</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-2 rounded-lg border bg-white dark:bg-gray-800 text-sm"
                                        placeholder="e.g. energy, mirror, renewable"
                                        value={currentPost.seo?.keywords || ''}
                                        onChange={(e) => setCurrentPost({ ...currentPost, seo: { ...currentPost.seo, keywords: e.target.value } })}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="w-full bg-red-600 text-white py-3 rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center gap-2 mt-8">
                                {isEditMode ? (
                                    <><Save className="w-5 h-5" /> Update Article</>
                                ) : (
                                    <><Plus className="w-5 h-5" /> Publish Article</>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
