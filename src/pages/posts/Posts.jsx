import { useState } from 'react';

import { FaEdit, FaPlus, FaSave, FaTrash } from 'react-icons/fa';
import Swal from 'sweetalert2';

import {
  useGetPostsQuery,
  useCreatePostMutation,
  useDeletePostMutation,
  useUpdatePostMutation,
} from '@/services/postsApi';

const Posts = () => {
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [editingPostId, setEditingPostId] = useState(null);

  const { data, error, isLoading } = useGetPostsQuery();
  console.log(useGetPostsQuery());
  const [createPost] = useCreatePostMutation();
  const [deletePost] = useDeletePostMutation();
  const [updatePost] = useUpdatePostMutation();

  const handleCreatePost = async () => {
    if (postTitle && postContent) {
      const newPost = {
        title: postTitle,
        body: postContent,
      };

      try {
        await createPost(newPost);
        setPostTitle('');
        setPostContent('');
        Swal.fire('Success!', 'Your post has been created.', 'success');
      } catch (error) {
        Swal.fire('Error!', 'There was an issue creating your post.', error);
      }
    } else {
      Swal.fire(
        'Warning!',
        'Please fill in both the title and content.',
        'warning'
      );
    }
  };

  const handleUpdatePost = async () => {
    if (postTitle && postContent) {
      const updatedPost = {
        id: editingPostId,
        title: postTitle,
        body: postContent,
      };

      try {
        await updatePost(updatedPost);
        setPostTitle('');
        setPostContent('');
        setEditingPostId(null); // Reset the editing state
        Swal.fire('Success!', 'Your post has been updated.', 'success');
      } catch (error) {
        Swal.fire('Error!', 'There was an issue updating your post.', error);
      }
    } else {
      Swal.fire(
        'Warning!',
        'Please fill in both the title and content.',
        'warning'
      );
    }
  };

  const handleDeletePost = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      reverseButtons: true,
    });

    if (result.isConfirmed) {
      await deletePost(id);
      Swal.fire('Deleted!', 'Your post has been deleted.', 'success');
    } else {
      Swal.fire('Cancelled', 'Your post is safe :)', 'info');
    }
  };

  const handleEditPost = (post) => {
    setPostTitle(post.title);
    setPostContent(post.body);
    setEditingPostId(post.id); // Set the editing post ID
  };

  return (
    <div className='font-sans text-center bg-gray-100 p-5 max-w-4xl mx-auto mt-12 rounded-lg shadow-md'>
      <header className='mb-4'>
        <h1 className='text-3xl font-black text-gray-900'>Posts</h1>
      </header>

      <div className='mb-6'>
        <input
          type='text'
          className='px-4 py-2 border border-gray-300 rounded-md w-full mb-4'
          placeholder='Post Title'
          value={postTitle}
          onChange={(e) => setPostTitle(e.target.value)}
        />
        <textarea
          className='px-4 py-2 border border-gray-300 rounded-md w-full mb-4'
          placeholder='Post Body'
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
        />
        {editingPostId ? (
          <button
            onClick={handleUpdatePost}
            className='mx-auto px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 flex items-center space-x-2'
          >
            <FaSave className='text-white' /> <span>Update Post</span>
          </button>
        ) : (
          <button
            onClick={handleCreatePost}
            className='mx-auto px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 flex items-center space-x-2'
          >
            <FaPlus className='text-white' /> <span>Create Post</span>
          </button>
        )}
      </div>

      {isLoading && <p>Loading posts...</p>}
      {error && <p className='text-red-500'>Failed to load posts</p>}

      <div className='h-[225px] overflow-auto'>
        {data?.data && data?.data?.length > 0 ? (
          data?.data?.map((post) => (
            <div
              key={post.id}
              className='bg-white p-4 rounded-lg shadow-md mb-4'
            >
              <h2 className='text-2xl font-semibold text-gray-800'>
                {post.title}
              </h2>
              <p className='text-gray-600'>{post.body}</p>
              <div className='flex justify-center space-x-2 mt-4'>
                <button
                  onClick={() => handleEditPost(post)}
                  className='px-4 py-2 text-white bg-green-500 rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-400 flex items-center space-x-2'
                >
                  <FaEdit className='text-white' /> <span>Edit Post</span>
                </button>

                <button
                  onClick={() => handleDeletePost(post.id)}
                  className='px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-400 flex items-center space-x-2'
                >
                  <FaTrash className='text-white' /> <span>Delete Post</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <p className='text-gray-600'>
            No posts available. Create your first post!
          </p>
        )}
      </div>
    </div>
  );
};

export default Posts;
