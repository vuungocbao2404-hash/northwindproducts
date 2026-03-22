sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("northwindproducts.controller.View1", {
        onInit() {
            //sap.m.MessageToast.show('Hello');

            // Below code will call North Wind OData service
            var omodel = this.getOwnerComponent().getModel();

            // Read Entity Set Products, and check if successful or not
            omodel.read('/Products',{
                success : (odata) => {
                    var json1 = new sap.ui.model.json.JSONModel();
                    json1.setData(odata.results);
                    console.log(odata.results);
                    this.getView().setModel(json1,'prod');
                },
                error : (err) => {

                }
            });
        },

        onAfterRendering : function() {
            sap.m.MessageToast.show('After Rendering');
        },

        onBeforeRendering : function() {
             sap.m.MessageToast.show('Before Rendering');
        },

        onExit : function() {

        },

        _greetMe : function() {
            sap.m.MessageToast.show('You just clicked me');
        }
    });
});