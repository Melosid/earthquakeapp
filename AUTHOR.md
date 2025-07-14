## A short description

App has four main parts
- Search component
    - Filter based on date range, magnitude range, geographic location (rectangular or circle)
    - Uses reactive forms
- Map component
    - Get strongest earthquakes from the search results and display them on map
    - Uses leaflet map
- Alert table
    - Display an "infinit" list of earthquakes from search results
    - Sort based on date and magnitude
- Charts
    - Display earthquake frequency per day and magnitude range
    - Uses echarts