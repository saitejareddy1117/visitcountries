import {Component} from 'react'

import {
  AppComponent,
  Heading,
  CountriesList,
  ListItem,
  ListPara,
  ListButton,
  VisitedCountries,
  VisitedListDisplay,
  ListItem1,
  EmptyHeader,
  ItemBox,
  ThumbItem,
  NameBox,
  NameOfItem,
  DeleteButton,
} from './styledComponents'

class Home extends Component {
  state = {
    list: this.props.list,
  }

  onClickChangeVisit = id => {
    this.setState(prevState => ({
      list: prevState.list.map(eachItem =>
        eachItem.id === id
          ? {...eachItem, isVisited: !eachItem.isVisited}
          : eachItem,
      ),
    }))
  }

  onRemoveVisit = id => {
    this.setState(prevState => ({
      list: prevState.list.map(eachItem =>
        eachItem.id === id
          ? {...eachItem, isVisited: false}
          : eachItem,
      ),
    }))
  }

  render() {
    const {list} = this.state
    const visitedList = list.filter(eachItem => eachItem.isVisited)

    return (
      <AppComponent>
        <Heading>Countries</Heading>

        <CountriesList>
          {list.map(eachItem => (
            <ListItem key={eachItem.id}>
              <ListPara>{eachItem.name}</ListPara>
              {eachItem.isVisited ? (
                <p style={{fontFamily: 'Roboto', color: '#94a3b8'}}>Visited</p>
              ) : (
                <ListButton
                  isVisit={eachItem.isVisited}
                  type="button"
                  onClick={() => this.onClickChangeVisit(eachItem.id)}
                >
                  Visit
                </ListButton>
              )}
            </ListItem>
          ))}
        </CountriesList>

        <VisitedCountries>
          <h1 style={{color: '#ffffff', fontFamily: 'Roboto', fontWeight: 'bold'}}>
            Visited Countries
          </h1>

          {visitedList.length > 0 ? (
            <VisitedListDisplay>
              {visitedList.map(eachItem => (
                <ListItem1 key={eachItem.id}>
                  <ItemBox>
                    <ThumbItem src={eachItem.imageUrl} alt="thumbnail" />
                    <NameBox>
                      <NameOfItem>{eachItem.name}</NameOfItem>
                      <DeleteButton
                        type="button"
                        onClick={() => this.onRemoveVisit(eachItem.id)}
                      >
                        Remove
                      </DeleteButton>
                    </NameBox>
                  </ItemBox>
                </ListItem1>
              ))}
            </VisitedListDisplay>
          ) : (
            <EmptyHeader>No Countries Visited Yet</EmptyHeader>
          )}
        </VisitedCountries>
      </AppComponent>
    )
  }
}

export default Home
