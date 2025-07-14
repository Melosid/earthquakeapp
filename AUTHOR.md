## A short description

Main components:
- **Search component**
    - Filter based on date range, magnitude range, geographic location (rectangular or circle)
    - Uses reactive forms
- **Map component**
    - Get strongest earthquakes from the search results and display them on map
    - Uses leaflet map
- **Alert table**
    - Display an "infinit" list of earthquakes from search results
    - Sort based on date and magnitude
- **Charts**
    - Display earthquake frequency per day and magnitude range
    - Uses echarts

App uses:
- **NgRx Store**
    - dispatch actions to initiate processes e.g load and sort table, get average magnitude
    - use effects to handle logic e.g generate earthquake frequency, magnitude distribution
    - use reducers to allow access to the store
- **Reactive forms**
    - to handle filters
- **Angular Material**
    - input fields, dropdowns, accordions, sidenav, cards
- **Leaflet**
    - to generate maps and lay strongest earthquakes from search results on the map
- **Echarts**
    - to generate line chart to earthquake frequency
    - to generate pie chart for magnitude distribution

Screenshots:
- **Visualize strongest earthquake positions on Map** ![Filters and Map](image.png)

- **Visualize frequency per day and magnitude distribution** ![Charts](image-1.png)

Stuff I'd like to add but didn't have the time:
- **Unit testing**
- **Mobile responsivity**
- **Better styling**
- **Error handling**
- **Loading state**