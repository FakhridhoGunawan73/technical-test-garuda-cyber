<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('user')->latest()->paginate(10);

        return response()->json([
            'message' => 'Posts retrieved successfully',
            'data' => $posts,
        ], 200);
    }

    // Membuat post baru untuk pengguna yang sedang login.
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $post = $request->user()->posts()->create($validated);

        return response()->json([
            'message' => 'Post created successfully',
            'data' => $post,
        ], 201);
    }

    // Menampilkan detail post berdasarkan ID.
    public function show($id)
    {
        $post = Post::with('user')->find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found',
            ], 404);
        }

        return response()->json([
            'message' => 'Post retrieved successfully',
            'data' => $post,
        ], 200);
    }

    // Memperbarui post milik pengguna yang sedang login.
    public function update(Request $request, $id)
    {
        $post = Post::find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found',
            ], 404);
        }

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'You are not authorized to update this post',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
        ]);

        $post->update($validated);

        return response()->json([
            'message' => 'Post updated successfully',
            'data' => $post,
        ], 200);
    }

    // Menghapus post milik pengguna yang sedang login.
    public function destroy(Request $request, $id)
    {
        $post = Post::find($id);

        if (! $post) {
            return response()->json([
                'message' => 'Post not found',
            ], 404);
        }

        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'You are not authorized to delete this post',
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post deleted successfully',
        ], 200);
    }
}
