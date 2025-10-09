import React, { useEffect, useState } from "react";
import service from "../appwrite/config";
import { Container, PostCard } from "../components";

export default function AllPost() {
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    service.getPost([]).then((posts) => {
      if (posts) {
        setPosts(posts.documents);
      }
    });
  }, []);

  return (
    <div>
      <Container>
        <div className="flex flex-wrap">
          {posts.map((post) => (
            <div key={post.$id} className="p-2 w-1/4">
                <PostCard post={post} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
