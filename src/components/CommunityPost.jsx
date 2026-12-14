import React, { useState } from "react";
import "./CommunityPost.css";

export default function CommunityPost({ post, currentUser = "You", onUpdate, onDelete }) {
  const [liked, setLiked] = useState(Boolean(post?.liked));
  const [likes, setLikes] = useState(Number(post?.likes) || 0);
  const [comments, setComments] = useState(post?.comments || []);
  const [commentText, setCommentText] = useState("");
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post?.title || "");
  const [editText, setEditText] = useState(post?.text || "");
  const [showDelete, setShowDelete] = useState(false);

  if (!post) return null;
  const author = post.author || "Levelix Learner";
  const isOwner = author === currentUser;

  const toggleLike = () => {
    setLiked((previous) => {
      setLikes((count) => Math.max(0, count + (previous ? -1 : 1)));
      return !previous;
    });
  };

  const addComment = (event) => {
    event.preventDefault();
    if (!commentText.trim()) return;
    setComments((previous) => [...previous, { id: Date.now(), author: currentUser, text: commentText.trim() }]);
    setCommentText("");
  };

  const saveEdit = (event) => {
    event.preventDefault();
    if (!editTitle.trim() || !editText.trim()) return;
    if (typeof onUpdate === "function") onUpdate({ ...post, title: editTitle.trim(), text: editText.trim() });
    setEditing(false);
  };

  return (
    <article className="lx-community-post">
      <div className="lx-post-top">
        <div className="lx-post-avatar">{(author.trim().slice(0, 2) || "LL").toUpperCase()}</div>
        <div className="lx-post-author"><strong>{author}</strong><span>{post.time || "Recently"}</span></div>
        {isOwner && <div className="lx-post-actions"><button type="button" onClick={() => setEditing((value) => !value)} aria-label="Edit post">Edit</button><button type="button" className="lx-delete-link" onClick={() => setShowDelete(true)}>Delete</button></div>}
      </div>

      {editing ? (
        <form className="lx-post-edit" onSubmit={saveEdit}>
          <input value={editTitle} onChange={(event) => setEditTitle(event.target.value)} maxLength={90} aria-label="Post title" />
          <textarea value={editText} onChange={(event) => setEditText(event.target.value)} rows="4" aria-label="Post content" />
          <div><button className="lx-post-primary" type="submit">Save changes</button><button className="lx-post-secondary" type="button" onClick={() => setEditing(false)}>Cancel</button></div>
        </form>
      ) : (
        <div className="lx-post-content"><h3>{post.title}</h3><p>{post.text}</p></div>
      )}

      <div className="lx-post-reactions"><button type="button" className={liked ? "is-liked" : ""} onClick={toggleLike} aria-pressed={liked}>{liked ? "♥ Liked" : "♡ Like"} <span>{likes}</span></button><span>{comments.length} comments</span></div>
      <div className="lx-post-comments">
        {comments.map((comment) => <div className="lx-post-comment" key={comment.id}><strong>{comment.author}</strong><span>{comment.text}</span></div>)}
        <form onSubmit={addComment}><input value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="Write a comment..." maxLength={300} aria-label="Write a comment" /><button type="submit" disabled={!commentText.trim()}>Send</button></form>
      </div>

      {showDelete && <div className="lx-post-modal-backdrop" role="presentation"><div className="lx-post-modal" role="dialog" aria-modal="true" aria-labelledby="lx-delete-title"><h3 id="lx-delete-title">Delete this post?</h3><p>This action cannot be undone.</p><div><button type="button" className="lx-post-secondary" onClick={() => setShowDelete(false)}>Cancel</button><button type="button" className="lx-post-danger" onClick={() => { if (typeof onDelete === "function") onDelete(post.id); setShowDelete(false); }}>Delete post</button></div></div></div>}
    </article>
  );
}
