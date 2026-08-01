import React from 'react';

function SearchBar({ searchText, setSearchText }) {
    return(
        <div className = 'card mt-4'>
            <div className ='card-body'>
                <div className = 'row'>
                    <div className = 'col-md-12'>
                        <input
                            type='text'
                            className = 'form-control'
                            placeholder='Search by Member ID, Full Name or NIC'
                            value={searchText}
                            onChange={(event)=> setSearchText(event.target.value)}
                        />
                    </div>
                </div>
            </div>
        </div>
    ); 
};

export default SearchBar;