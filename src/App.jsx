import {useOptimistic, useState} from 'react';

function Follow() {
    const [follower, setFollower] = useState(7);
    const [optimisticFollower, addOptimistic] =
        useOptimistic (
            follower,
            (currentState, newValue) => currentState + newValue
        );
    const handleFollow = async () => {
        addOptimistic(1);

        const newFollower = await fetch('https://httpbin.org/post', {
            method: 'POST',
            body: JSON.stringify({followers: follower + 1})
        })
            .then(res => res.json())
            .then(data => data.json.followers)
        setFollower(newFollower);
    };


    return (
        <button onClick = {handleFollow}>
            {optimisticFollower}
        </button>
    )}