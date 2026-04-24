sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'br/fiori/attachment/test/integration/FirstJourney',
		'br/fiori/attachment/test/integration/pages/CurrencyList',
		'br/fiori/attachment/test/integration/pages/CurrencyObjectPage',
		'br/fiori/attachment/test/integration/pages/CountryObjectPage'
    ],
    function(JourneyRunner, opaJourney, CurrencyList, CurrencyObjectPage, CountryObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('br/fiori/attachment') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheCurrencyList: CurrencyList,
					onTheCurrencyObjectPage: CurrencyObjectPage,
					onTheCountryObjectPage: CountryObjectPage
                }
            },
            opaJourney.run
        );
    }
);