// Build a comment section with top-level comments and nested replies.

// Input and button to add new top-level comments

// Display list of comments with author name and text

// Reply button on each comment to add a nested reply

// Replies displayed indented under their parent

// Timestamp or time indicator on each comment

// At least 2 levels of nesting supported



import { useState } from "react";


function CommentItem({ comment, onReply, depth = 0 }) {
  const [replyText, setReplyText] = useState('');
  const [showReply, setShowReply] = useState(false);

  const handleReply = () => {
    if (!replyText.trim()) return;

    onReply(comment.id, replyText.trim());

    setReplyText('');
    setShowReply(false);
  };

  return (
    <div
      style={{
        marginTop: '15px',
        marginLeft: depth === 0 ? '0px' : '20px',
        padding: '12px',
        borderLeft: '2px solid #ddd'
      }}
    >
      <strong>{comment.author}</strong>

      <p>{comment.text}</p>

      <small style={{ color: 'gray' }}>
        {comment.time}
      </small>

      <div>
        <button
          onClick={() => setShowReply(!showReply)}
          style={{ marginTop: '8px' }}
        >
          Reply
        </button>
      </div>

      {showReply && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
          <input
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
          />

          <button onClick={handleReply}>
            Send
          </button>
        </div>
      )}

      {/* Render nested replies recursively */}
      {(comment.replies || []).map((reply) => (
        <CommentItem
          key={reply.id}
          comment={reply}
          onReply={onReply}
          depth={depth + 1}
        />
      ))}
    </div>
  );
}


export default function App() {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');

  // Add top-level comment
  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      author: 'User',
      text: newComment.trim(),
      time: new Date().toLocaleString(),
      replies: []
    };

    setComments(prev => [...prev, comment]);
    setNewComment('');
  };

  // Add nested reply
  
  const addReply = (parentId, replyText) => {
    const reply = {
      id: Date.now() + Math.random(),
      author: 'User',
      text: replyText,
      time: new Date().toLocaleString(),
      replies: []
    };
  
    const updateComments = (items) => {
      return items.map((comment) => {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: [...(comment.replies || []), reply]
          };
        }
  
        return {
          ...comment,
          replies: updateComments(comment.replies || [])
        };
      });
    };
  
    setComments((prev) => updateComments(prev));
  };


  return (
    <div style={{
      padding: '20px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h2>Comment Section</h2>

      {/* Top-level comment input */}
      <div style={{
        display: 'flex',
        gap: '8px',
        marginBottom: '20px'
      }}>
        <input
          style={{
            flex: 1,
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
          placeholder="Write a comment..."
          value={newComment}
          onChange={e => setNewComment(e.target.value)}
        />

        <button onClick={handleAddComment}>
          Post
        </button>
      </div>

      {/* Display comments */}
      {comments.map(comment => (
        <CommentItem
          key={comment.id}
          comment={comment}
          onReply={addReply}
        />
      ))}
    </div>
  );
}
