sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'br.fiori.attachment',
            componentId: 'CurrencyObjectPage',
            contextPath: '/Currency'
        },
        CustomPageDefinitions
    );
});