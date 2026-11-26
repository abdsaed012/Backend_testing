const posts = [
    {
        id: 1,
        name: 'post 1'
    },
    {
        id: 3,
        name: 'post 3'
    },
    {
        id: 2,
        name: 'post 2'
    }
];

export const getPosts = (req, res) => {
    res.json(posts);
};