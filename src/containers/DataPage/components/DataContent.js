import React, { useEffect, useState } from 'react';
import { withRouter } from 'react-router-dom';
import T from 'prop-types';
import { Page, api } from 'state-template';
import { headerPadding } from '../../../utils/environment';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';

export const DataContent = (props) => {
    const {
        exampleDataSelector,
        lastFetchedSelector,
        exampleDataDispatch,
        refresh,
    } = props;

    // Name all state variables ending with "State".  This makes it easier to distingush between 
    // state and other variables
    const [dataCachedState, setDataCachedState] = useState(true);
    const [randomDataState, setRandomDataState] = useState([]);

    // refetches if past delay
    const loadExampleData = () => {

        // refreshes data every 10 seconds
        if (api.shouldFetch(lastFetchedSelector, 10000)) {
            exampleDataDispatch();
            setDataCachedState(true);
        } else {
            setDataCachedState(false)
        }
    }


    // Called when component is mounted
    useEffect(() => {
        loadExampleData();
        window.scrollTo(0, 0);
        // eslint-disable-next-line
    }, []);

    // Forces the page to rerender as refresh is Math.random().  Fixes the issue if page already loaded, but
    // user clicks on icon in header.  If no icon in header, remove this useEffect.
    useEffect(() => {
        loadExampleData();
        // eslint-disable-next-line
    }, [refresh]);

    // Called whenever the example data (in Redux) changes
    useEffect(() => {
        let numberOfRecords = getRandomInt(1, 10)
        let randomRecords = [];

        if (exampleDataSelector.length > 0) {
            let usedNumbers = [];
            for (var i = 0; i < numberOfRecords; i++) {
                let randomNumber = getRandomInt(0, 199);

                // eslint-disable-next-line
                while (usedNumbers.find((x) => x === randomNumber)) {
                    randomNumber = getRandomInt(0, 199);
                }

                usedNumbers.push(randomNumber);
                randomRecords.push(exampleDataSelector[randomNumber]);
            }

            setRandomDataState(randomRecords);
        }
    }, [exampleDataSelector]);

    const getRandomInt = (min, max) => {
        min = Math.ceil(min);
        max = Math.floor(max);

        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    return (
        <div className={headerPadding()}>
            <Page title={'Data Caching'}>
                <strong>Date: </strong> {Date().toLocaleString('en-US')}
                <br />
                <strong>Data caching: </strong> 10 seconds
                        <br />
                <strong>Fetch Data: </strong>{`${dataCachedState}`}
                <br />
                <br />
                {<strong>Total Records: </strong>}{randomDataState.length}
                <ul>
                    {
                        randomDataState.map((x) => (
                            <li key={x.id}>{JSON.stringify(x)}</li>
                        ))
                    }
                </ul>
            </Page>
        </div >
    );

}

DataContent.propTypes = {
    exampleDataSelector: T.arrayOf(
        T.shape({ id: T.number }),
    ).isRequired,
    lastFetchedSelector: T.number,
    exampleDataDispatch: T.func.isRequired,
};

DataContent.defaultProps = {
    lastFetchedSelector: null,
};

// Name all selector variables ending with "Selector".  This makes it easier to distingush between 
// selector and other variables
export const mapStateToProps = createStructuredSelector({
    exampleDataSelector: selectors.getExampleData(),
    lastFetchedSelector: selectors.getLastFetched(),
});

// Name all dispatch variables ending with "Dispatch".  This makes it easier to distingush between 
// dispatch and other variables
export const mapDispatchToProps = (dispatch) => ({
    exampleDataDispatch: () => dispatch(actions.getExampleData()),
});

const usingRouter = withRouter(DataContent);
const withRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default withRedux;
