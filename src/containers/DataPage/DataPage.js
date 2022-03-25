import React from 'react';
import DataContent from './components/DataContent'

export const DataPage = () => (
  <DataContent
    // Prop (refresh) forces the page to rerender as the prop will always change.  Fixes issue if
    // page is already mounted and icon (in header) is clicked again.  Might be helpful if form 
    // calls an API to get data and the data changes.  Otherwise,remove "refresh" property.
    refresh={Math.random()}
  />
)

export default DataPage;
