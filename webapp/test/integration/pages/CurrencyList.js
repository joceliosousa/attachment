sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'br.fiori.attachment',
            componentId: 'CurrencyList',
            contextPath: '/Currency'
        },
        CustomPageDefinitions
    );
});