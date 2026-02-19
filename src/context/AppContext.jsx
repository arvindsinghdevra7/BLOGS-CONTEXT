import { createContext, useState } from "react";
import { baseUrl } from "../../baseurl";

export const AppContext = createContext();


// step 1
// provider ka topic
export default function AppContextProvider({children}){
    const [loading, setLoading] = useState(false);
    const [posts, setPosts] = useState([]);
    const [pages, setPages] = useState(1);
    const [totalPages, setTotalPages] = useState(null);

    //  data filling
    async function fetchBlogPosts(page=1) {
        setLoading(true);
      let url = `${baseUrl}&page=${page}`;

        try {
            let result = await fetch(url);
            const data=await result.json();
            console.log(data)
            setPages(data.page)
            setPosts(data.posts)
            setTotalPages(data.totalPages)

        } catch (error) {
            console.log("Error in fetching data");
            setPages(1)
            setPosts([])
            setTotalPages(null)
        }
        setLoading(false)
    }

    // page chnge
    function pagesHandleChange(page){
        setPages(page)
        fetchBlogPosts(page)
    }

    const value={
        loading,
        setLoading,
        posts,
        setPosts,
        pages,
        setPages,
        totalPages,
        setTotalPages,
        fetchBlogPosts,
        pagesHandleChange
    }

    

    return <AppContext.Provider value={value}>
    {children}
    </AppContext.Provider>

    }
