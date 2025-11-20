import { supabase } from '../services/api'

export const getPosts = async () => {
    const {data} = await await supabase.from('posts').select('*');

    if(data){
        return data;
    }

    return []
}

export const getPostBySlug = async (id) => {
    const { data, error } = await supabase
        .from('posts')
        .select('*') 
        .eq('id', id)
        .limit(1);

    console.log("Buscando post com ID/Slug:", id);

    if (error) {
        console.error("Erro ao buscar post:", error);
        return null; 
    }

    if (data && data.length > 0) {
        return data[0]; 
    }

    return null;
}