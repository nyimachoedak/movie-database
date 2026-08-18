import type { Movies } from '@/types/movie';
import { Star } from 'lucide-react';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const MovieDetail = () => {
    const {id}=useParams();
    const [movie, setMovie]= useState<Movies | null>(null);
    useEffect(()=>{
        async function  fetchMovie(){
            const response=await fetch (`https://apt.tvmaze.com/shows/${id}`);
            const data: Movies= await response.json();
            setMovie(data);
        }
        fetchMovie();
    },[id]);
    if (!movie){
        return <p>Loading..</p>;
    }
  return (
    <main className='mx-auto max-w-4 p-8'>
        <div className='grid gap-8 md:grid-cols-2'>
            {movie.image?.original && (
                <img src={movie.image.original}  alt={movie.name}/>
            )}
        <div className="">
        <h1 className="text-4xl font-bold">
            {movie.name}
        </h1>
        <p className="flex items-center gap-2 mt-4">
            Rating:<Star />
            {movie.rating.average}
        </p>
        <div dangerouslySetInnerHTML={{
            __html:movie.summary || "No Description Available",
        }}
           />
           </div> 
        </div>
    </main>
  )
};

export default MovieDetail