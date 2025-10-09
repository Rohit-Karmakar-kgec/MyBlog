import React, { useState } from 'react';
import service from '../appwrite/config';
import { Container, PostCard } from '../components';

export default function Home() {
    const [posts, setposts] = useState([]);
    
    useEffect(() => {
        service.getPost().then((posts) => {
            if(posts) {
                setposts(posts)
            }
        })
    }, []);

    return (
        <h1>test</h1>
        // <div>
        //     <Container>
        //         <div className='w-full py-8'>
        //             {posts.map((post) => (
        //                 <div className='flex flex-wrap'>
        //                     <PostCard {...post}/>
        //                 </div>
        //             ))}
        //         </div>
        //     </Container>
        // </div>
    )
}