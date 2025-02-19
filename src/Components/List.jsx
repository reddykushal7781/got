import React from 'react';
import SingleItem from './SingleItem';

const List = ({data, selectedCategory, searchedText}) => {
  console.log(searchedText);
  function kkk(){
    let ans = data.filter((element) => (element["name"]).toLowerCase().includes(searchedText))
    console.log(ans);
  }
  kkk();

  return (
    <>
      <div className="cont flex flex-wrap gap-[20px] justify-center max-w-[1300px]">
          {searchedText === '' ? 
                              data[selectedCategory]['people'].map((item, index2) => (
                                  <SingleItem item={item} key={index2}/>
                              ))

                              : 

                              data
                              .map((element) => element["people"])
                              .reduce((acc, element) => {
                                return acc.concat(element)
                              }, [])
                              .filter((element) => (element["name"]).toLowerCase().includes(searchedText))
                              
                              
                              .map((element,index) => (
                                <SingleItem item={element} key={`${index}`}/>
                              ))

        }
      </div>
    </>
  )
}

export default List