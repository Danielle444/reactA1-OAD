export default function LikeDisplay(props) {
  let isLiked = props.isLiked;

  return (
    <div>
      <p> Likes: {props.likeCount}</p>
      {isLiked ? (
        <p>סימנת לייק לפוסט זה</p>
      ) : (
        <p>עדיין לא סימנת לייק לפוסט זה</p>
      )}
    </div>
  );
}
