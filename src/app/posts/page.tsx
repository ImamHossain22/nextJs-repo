import { lightningCssTransform } from "next/dist/build/swc/generated-native";
import React from "react";

const PostsPage = async () => {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10",
    {
      cache: "force-cache",
    }
  );

  const posts = await res.json();

  console.log(posts);

  return (
    <div className="grid grid-cols-5 gap-5 p-2  ">
      {posts.map((post: any) => (
        <div className="border bg-blue-800 border-amber-700 " key={post.id}>
              <h2>{post.title}</h2>
              <p>{post.body }</p>
        </div>
      ))}
    </div>
  );
};

export default PostsPage;
