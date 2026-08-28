export interface AppAnswerSnippet {
  id: number;
  title: string;
  description: string;
  code: string;
}

export const appAnswerSnippets: AppAnswerSnippet[] = [
  {
    id: 1,
    title: "Screen 1 — Home Screen",
    description: "The main landing screen with navigation cards for Submit Invoice and View Invoices.",
    code: `Screens:
  Screeen_Home_1:
    Properties:
      LoadingSpinnerColor: =RGBA(56, 96, 178, 1)
    Children:
      - ScreenContainer1_1:
          Control: GroupContainer@1.5.0
          Variant: AutoLayout
          Properties:
            Height: =Parent.Height
            LayoutAlignItems: =LayoutAlignItems.Center
            LayoutDirection: =LayoutDirection.Vertical
            LayoutGap: =16
            PaddingBottom: =16
            PaddingLeft: =16
            PaddingRight: =16
            PaddingTop: =16
            Width: =Parent.Width
          Children:
            - HeaderContainer1_1:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  FillPortions: =0
                  Height: =75
                  LayoutAlignItems: =LayoutAlignItems.Center
                  LayoutDirection: =LayoutDirection.Horizontal
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  PaddingBottom: =8
                  PaddingLeft: =8
                  PaddingRight: =8
                  PaddingTop: =8
                  RadiusBottomLeft: =8
                  RadiusBottomRight: =8
                  RadiusTopLeft: =8
                  RadiusTopRight: =8
                Children:
                  - Header1_4:
                      Control: Header@0.0.44
                      Properties:
                        BasePaletteColor: =RGBA(249, 83, 109, 1)
                        Logo: ='istockphoto-530958571-612x612'
                        Style: ='Header.Style'.Primary
                        Title: ="Invoice Tracker"
            - MainContainer1_1:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  DropShadow: =DropShadow.None
                  Fill: =RGBA(232, 220, 220, 0)
                  LayoutAlignItems: =LayoutAlignItems.Stretch
                  LayoutDirection: =LayoutDirection.Horizontal
                  LayoutGap: =16
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  LayoutOverflowY: =LayoutOverflow.Scroll
                  LayoutWrap: =true
                  PaddingBottom: =2
                  PaddingLeft: =2
                  PaddingRight: =2
                  PaddingTop: =2
                  RadiusBottomLeft: =0
                  RadiusBottomRight: =0
                  RadiusTopLeft: =0
                  RadiusTopRight: =0
                Children:
                  - Container1_1:
                      Control: GroupContainer@1.5.0
                      Variant: AutoLayout
                      Properties:
                        BorderColor: =RGBA(255, 191, 0, 1)
                        BorderThickness: =2
                        Fill: =RGBA(255, 255, 255, 1)
                        LayoutAlignItems: =LayoutAlignItems.Center
                        LayoutDirection: =LayoutDirection.Vertical
                        LayoutGap: =5
                        LayoutJustifyContent: =LayoutJustifyContent.Center
                        LayoutMinHeight: =300
                        LayoutMinWidth: =If(Screeen_Home_1.Size = ScreenSize.Small, Parent.Width, 400)
                        LayoutOverflowY: =LayoutOverflow.Scroll
                        PaddingBottom: =10
                        PaddingLeft: =5
                        PaddingRight: =5
                        PaddingTop: =10
                      Children:
                        - ImageContainer1_1:
                            Control: GroupContainer@1.5.0
                            Variant: AutoLayout
                            Properties:
                              AlignInContainer: =AlignInContainer.Center
                              DropShadow: =DropShadow.None
                              FillPortions: =1.5
                              LayoutAlignItems: =LayoutAlignItems.Center
                              LayoutDirection: =LayoutDirection.Vertical
                              LayoutGap: =5
                              LayoutJustifyContent: =LayoutJustifyContent.End
                              LayoutMinWidth: =Container1_1.Width
                              PaddingBottom: =8
                              PaddingLeft: =8
                              PaddingRight: =8
                              PaddingTop: =8
                              RadiusBottomLeft: =0
                              RadiusBottomRight: =0
                              RadiusTopLeft: =0
                              RadiusTopRight: =0
                              Width: =Parent.Width
                            Children:
                              - Icon1:
                                  Control: Classic/Icon@2.5.0
                                  Properties:
                                    BorderColor: =RGBA(0, 18, 107, 1)
                                    Color: =RGBA(0, 18, 107, 1)
                                    Icon: =Icon.AddDocument
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    OnSelect: =Navigate(Screen_Submitinvoice,ScreenTransition.Fade)
                        - TitleContainer1_1:
                            Control: GroupContainer@1.5.0
                            Variant: AutoLayout
                            Properties:
                              AlignInContainer: =AlignInContainer.Center
                              DropShadow: =DropShadow.None
                              LayoutAlignItems: =LayoutAlignItems.Center
                              LayoutDirection: =LayoutDirection.Vertical
                              LayoutMinWidth: =Container1_1.Width
                              PaddingBottom: =8
                              PaddingLeft: =8
                              PaddingRight: =8
                              PaddingTop: =20
                              RadiusBottomLeft: =0
                              RadiusBottomRight: =0
                              RadiusTopLeft: =0
                              RadiusTopRight: =0
                              Width: =Parent.Width
                            Children:
                              - FeatureItemButton1_1:
                                  Control: Button@0.0.45
                                  Properties:
                                    AccessibleLabel: ="Featured item button"
                                    Appearance: ='ButtonCanvas.Appearance'.Transparent
                                    FontSize: =20
                                    FontWeight: =FontWeight.Bold
                                    LayoutMinWidth: =Parent.Width
                                    Text: ="Submit Invoice"
                                    Width: =Parent.Width
                              - DescriptionText1_1:
                                  Control: Text@0.0.51
                                  Properties:
                                    Align: ='TextCanvas.Align'.Center
                                    FillPortions: =1
                                    LayoutMinWidth: =Parent.Width
                                    Size: =16
                                    Text: ="Submit your Invoice Document"
                                    VerticalAlign: =VerticalAlign.Top
                                    Width: =Parent.Width
                  - Container21_1:
                      Control: GroupContainer@1.5.0
                      Variant: AutoLayout
                      Properties:
                        BorderColor: =RGBA(255, 191, 0, 1)
                        BorderThickness: =2
                        Fill: =RGBA(255, 255, 255, 1)
                        LayoutAlignItems: =LayoutAlignItems.Center
                        LayoutDirection: =LayoutDirection.Vertical
                        LayoutGap: =5
                        LayoutJustifyContent: =LayoutJustifyContent.Center
                        LayoutMinHeight: =300
                        LayoutMinWidth: =If(Screeen_Home_1.Size = ScreenSize.Small, Parent.Width, 400)
                        LayoutOverflowY: =LayoutOverflow.Scroll
                        PaddingBottom: =10
                        PaddingLeft: =5
                        PaddingRight: =5
                        PaddingTop: =10
                      Children:
                        - ImageContainer21_1:
                            Control: GroupContainer@1.5.0
                            Variant: AutoLayout
                            Properties:
                              AlignInContainer: =AlignInContainer.Center
                              DropShadow: =DropShadow.None
                              FillPortions: =1.5
                              LayoutAlignItems: =LayoutAlignItems.Center
                              LayoutDirection: =LayoutDirection.Vertical
                              LayoutGap: =5
                              LayoutJustifyContent: =LayoutJustifyContent.End
                              LayoutMinWidth: =Container21_1.Width
                              PaddingBottom: =8
                              PaddingLeft: =8
                              PaddingRight: =8
                              PaddingTop: =8
                              RadiusBottomLeft: =0
                              RadiusBottomRight: =0
                              RadiusTopLeft: =0
                              RadiusTopRight: =0
                              Width: =Parent.Width
                            Children:
                              - Icon3:
                                  Control: Classic/Icon@2.5.0
                                  Properties:
                                    BorderColor: =RGBA(0, 18, 107, 1)
                                    Color: =RGBA(0, 18, 107, 1)
                                    Icon: =Icon.Currency
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    OnSelect: =Navigate(Screen_Invoices,ScreenTransition.Fade)
                        - TitleContainer21_1:
                            Control: GroupContainer@1.5.0
                            Variant: AutoLayout
                            Properties:
                              AlignInContainer: =AlignInContainer.Center
                              DropShadow: =DropShadow.None
                              LayoutAlignItems: =LayoutAlignItems.Center
                              LayoutDirection: =LayoutDirection.Vertical
                              LayoutMinWidth: =Container21_1.Width
                              PaddingBottom: =8
                              PaddingLeft: =8
                              PaddingRight: =8
                              PaddingTop: =20
                              RadiusBottomLeft: =0
                              RadiusBottomRight: =0
                              RadiusTopLeft: =0
                              RadiusTopRight: =0
                              Width: =Parent.Width
                            Children:
                              - FeatureItemButton21_1:
                                  Control: Button@0.0.45
                                  Properties:
                                    AccessibleLabel: ="Featured item button"
                                    Appearance: ='ButtonCanvas.Appearance'.Transparent
                                    FontSize: =20
                                    FontWeight: =FontWeight.Bold
                                    LayoutMinWidth: =Parent.Width
                                    Text: ="View Invoices"
                                    Width: =Parent.Width
                              - DescriptionText21_1:
                                  Control: Text@0.0.51
                                  Properties:
                                    Align: ='TextCanvas.Align'.Center
                                    FillPortions: =1
                                    LayoutMinWidth: =Parent.Width
                                    Size: =16
                                    Text: ="View your invoices"
                                    VerticalAlign: =VerticalAlign.Top
                                    Width: =Parent.Width`,
  },
  {
    id: 2,
    title: "Screen 2 — Submit Invoice",
    description: "The invoice submission screen with Receipt Processor AI, form fields, and approval workflow trigger.",
    code: `Screens:
  Screen_Submitinvoice:
    Properties:
      Fill: =RGBA(255, 255, 255, 1)
      LoadingSpinnerColor: =RGBA(0, 120, 212, 1)
      OnVisible: |-
        =ClearCollect(
            colVendors,
            {Value: "All"},
            Distinct(ShowColumns(Invoice, VendorName), cr61e_vendorname)
        )
    Children:
      - ScreenContainer2_3:
          Control: GroupContainer@1.5.0
          Variant: AutoLayout
          Properties:
            Fill: =RGBA(245, 245, 245, 1)
            Height: =Parent.Height
            LayoutAlignItems: =LayoutAlignItems.Center
            LayoutDirection: =LayoutDirection.Vertical
            LayoutGap: =16
            PaddingBottom: =16
            PaddingLeft: =16
            PaddingRight: =16
            PaddingTop: =16
            Width: =Parent.Width
          Children:
            - HeaderContainer2_3:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  Fill: =RGBA(255, 255, 255, 1)
                  FillPortions: =0
                  Height: =75
                  LayoutAlignItems: =LayoutAlignItems.Center
                  LayoutDirection: =LayoutDirection.Horizontal
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  RadiusBottomLeft: =8
                  RadiusBottomRight: =8
                  RadiusTopLeft: =8
                  RadiusTopRight: =8
                Children:
                  - Header1_3:
                      Control: Header@0.0.44
                      Properties:
                        BasePaletteColor: =RGBA(168, 110, 235, 1)
                        Font: =Font.'Lato Black'
                        Logo: ='PPCOEPATCHFINALFINAL copy.001'
                        OnSelectLogo: =Back(ScreenTransition.Fade)
                        Title: ="Invoice Tracker"
                        TitleFontSize: =26
            - MainContainer2_3:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  DropShadow: =DropShadow.None
                  Fill: =RGBA(245, 245, 245, 1)
                  LayoutAlignItems: =LayoutAlignItems.Stretch
                  LayoutDirection: =LayoutDirection.Horizontal
                  LayoutGap: =16
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  LayoutOverflowY: =LayoutOverflow.Scroll
                  LayoutWrap: =true
                  PaddingBottom: =2
                  PaddingLeft: =2
                  PaddingRight: =2
                  PaddingTop: =2
                  RadiusBottomLeft: =0
                  RadiusBottomRight: =0
                  RadiusTopLeft: =0
                  RadiusTopRight: =0
                Children:
                  - Container1_5:
                      Control: GroupContainer@1.5.0
                      Variant: AutoLayout
                      Properties:
                        DropShadow: =DropShadow.None
                        LayoutAlignItems: =LayoutAlignItems.Center
                        LayoutDirection: =LayoutDirection.Vertical
                        LayoutGap: =20
                        LayoutMinHeight: =300
                        LayoutMinWidth: =If(Screen_Submitinvoice.Size = ScreenSize.Small, Parent.Width, 400)
                        LayoutOverflowY: =LayoutOverflow.Scroll
                        PaddingBottom: =10
                        PaddingLeft: =5
                        PaddingRight: =5
                        PaddingTop: =10
                      Children:
                        - ImageContainer1_4:
                            Control: GroupContainer@1.5.0
                            Variant: AutoLayout
                            Properties:
                              AlignInContainer: =AlignInContainer.SetByContainer
                              DropShadow: =DropShadow.Semilight
                              Fill: =RGBA(255, 255, 255, 1)
                              FillPortions: =0
                              Height: =50
                              LayoutAlignItems: =LayoutAlignItems.Center
                              LayoutDirection: =LayoutDirection.Horizontal
                              LayoutGap: =5
                              LayoutJustifyContent: =LayoutJustifyContent.Center
                              LayoutMinWidth: =Container1_5.Width
                              RadiusBottomLeft: =0
                              RadiusBottomRight: =0
                              RadiusTopLeft: =0
                              RadiusTopRight: =0
                              Width: =Parent.Width
                            Children:
                              - Text5:
                                  Control: ModernText@1.0.0
                                  Properties:
                                    Align: =Align.Center
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    Text: ="Vendor Name"
                                    Width: =120
                              - Combo_VendorName:
                                  Control: DropDown@0.0.45
                                  Properties:
                                    Items: =colVendors
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    Width: =120
                              - Text6:
                                  Control: ModernText@1.0.0
                                  Properties:
                                    Align: =Align.Center
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    Text: ="Invoice Date ( From )"
                              - Date_From:
                                  Control: ModernDatePicker@1.0.0
                                  Properties:
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                              - Text7:
                                  Control: ModernText@1.0.0
                                  Properties:
                                    Align: =Align.Center
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    Text: ="Invoice Date ( To )"
                              - Date_To:
                                  Control: ModernDatePicker@1.0.0
                                  Properties:
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                              - ButtonCanvas3:
                                  Control: Button@0.0.45
                                  Properties:
                                    Icon: ="ArrowClockwise"
                                    LayoutMinHeight: =16
                                    LayoutMinWidth: =16
                                    Text: ="Refresh"
                        - Table2:
                            Control: Table@1.0.278
                            Properties:
                              Items: |-
                                =Filter(
                                    Invoice,
                                    Combo_VendorName.Selected.Value = "All" ||
                                        ThisRecord.VendorName = Combo_VendorName.Selected.Value,
                                    IsBlank(Date_From.SelectedDate) ||
                                        ThisRecord.InvoiceDate >= Date_From.SelectedDate,
                                    IsBlank(Date_To.SelectedDate) ||
                                        ThisRecord.InvoiceDate <= Date_To.SelectedDate
                                )
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Width: =Parent.Width
                            Children:
                              - InvoiceId2:
                                  Control: TableDataField@1.5.0
                                  Variant: textualColumn
                                  IsLocked: true
                                  Properties:
                                    FieldDisplayName: ="InvoiceId"
                                    FieldName: ="cr61e_invoiceidentifier"
                                    FieldType: ="s"
                                    Order: =1
                              - VendorName2:
                                  Control: TableDataField@1.5.0
                                  Variant: textualColumn
                                  IsLocked: true
                                  Properties:
                                    FieldDisplayName: ="VendorName"
                                    FieldName: ="cr61e_vendorname"
                                    FieldType: ="s"
                                    Order: =2
                              - InvoiceDate2:
                                  Control: TableDataField@1.5.0
                                  Variant: textualColumn
                                  IsLocked: true
                                  Properties:
                                    FieldDisplayName: ="InvoiceDate"
                                    FieldName: ="cr61e_invoicedate"
                                    FieldType: ="d"
                                    Order: =3
                              - Amount2:
                                  Control: TableDataField@1.5.0
                                  Variant: textualColumn
                                  IsLocked: true
                                  Properties:
                                    FieldDisplayName: ="Amount"
                                    FieldName: ="cr61e_invoiceamount"
                                    FieldType: ="$"
                                    Order: =4`,
  },
  {
    id: 3,
    title: "Screen 3 — View Invoices",
    description: "The invoice listing screen with vendor filter, date range filter, and a data table displaying invoice records with approval status.",
    code: `Screens:
  Screen_Invoices:
    Properties:
      LoadingSpinnerColor: =RGBA(56, 96, 178, 1)
      OnVisible: "=ClearCollect( \\r\\n    colVendors, \\r\\n    {Value: \\"All\\"}, \\r\\n    Distinct(ShowColumns(Invoice, VendorName),cr61e_vendorname) \\r\\n) "
    Children:
      - ScreenContainer2:
          Control: GroupContainer@1.5.0
          Variant: AutoLayout
          Properties:
            Fill: =RGBA(245, 245, 245, 1)
            Height: =Parent.Height
            LayoutAlignItems: =LayoutAlignItems.Stretch
            LayoutDirection: =LayoutDirection.Vertical
            LayoutGap: =16
            PaddingBottom: =16
            PaddingLeft: =16
            PaddingRight: =16
            PaddingTop: =16
            Width: =Parent.Width
          Children:
            - HeaderContainer2:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  Fill: =RGBA(255, 255, 255, 1)
                  FillPortions: =0
                  Height: =75
                  LayoutAlignItems: =LayoutAlignItems.Center
                  LayoutDirection: =LayoutDirection.Horizontal
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  PaddingBottom: =8
                  PaddingLeft: =8
                  PaddingRight: =8
                  PaddingTop: =8
                  RadiusBottomLeft: =8
                  RadiusBottomRight: =8
                  RadiusTopLeft: =8
                  RadiusTopRight: =8
                Children:
                  - Header1_1:
                      Control: Header@0.0.44
                      Properties:
                        BasePaletteColor: =RGBA(249, 83, 109, 1)
                        Logo: ='istockphoto-530958571-612x612'
                        OnSelectLogo: =Back()
                        Title: ="Invoice Data"
            - MainContainer2:
                Control: GroupContainer@1.5.0
                Variant: AutoLayout
                Properties:
                  Fill: =RGBA(255, 255, 255, 1)
                  LayoutAlignItems: =LayoutAlignItems.Center
                  LayoutDirection: =LayoutDirection.Vertical
                  LayoutMinHeight: =16
                  LayoutMinWidth: =16
                  PaddingBottom: =8
                  PaddingLeft: =8
                  PaddingRight: =8
                  PaddingTop: =8
                  RadiusBottomLeft: =8
                  RadiusBottomRight: =8
                  RadiusTopLeft: =8
                  RadiusTopRight: =8
                Children:
                  - Container3:
                      Control: GroupContainer@1.5.0
                      Variant: AutoLayout
                      Properties:
                        FillPortions: =0
                        Height: =50
                        LayoutAlignItems: =LayoutAlignItems.Center
                        LayoutDirection: =LayoutDirection.Horizontal
                        LayoutGap: =20
                        LayoutMinHeight: =16
                        LayoutMinWidth: =16
                        PaddingBottom: =8
                        PaddingLeft: =8
                        PaddingRight: =8
                        PaddingTop: =8
                      Children:
                        - TextCanvas2:
                            Control: Text@0.0.51
                            Properties:
                              Height: =Parent.Height
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Text: ="Vendor Name"
                              Width: =80
                        - Combo_VendorName:
                            Control: ComboBox@0.0.51
                            Properties:
                              DefaultSelectedItems: =["All"]
                              Items: '=colVendors '
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                        - TextCanvas3:
                            Control: Text@0.0.51
                            Properties:
                              Height: =Parent.Height
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Text: ="Invoice Date ( From )"
                              Width: =80
                        - Date_From:
                            Control: DatePicker@0.0.46
                            Properties:
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Width: =250
                        - TextCanvas4:
                            Control: Text@0.0.51
                            Properties:
                              Height: =Parent.Height
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Text: ="Invoice Date ( To )"
                              Width: =80
                        - Date_To:
                            Control: DatePicker@0.0.46
                            Properties:
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              Width: =250
                        - ButtonCanvas1:
                            Control: Button@0.0.45
                            Properties:
                              LayoutMinHeight: =16
                              LayoutMinWidth: =16
                              OnSelect: =Reset(Date_From) & Reset(Date_To)
                              Text: ="Refresh Date"
                              Width: =110
                  - Table1:
                      Control: Table@1.0.278
                      Properties:
                        Height: =Parent.Height
                        Items: |-
                          =Filter( 
                              Invoice, 
                              Combo_VendorName.Selected.Value = "All" || ThisRecord.VendorName 
                          =  Combo_VendorName.Selected.Value, 
                              IsBlank(Date_From.SelectedDate) || ThisRecord.InvoiceDate >= 
                          Date_From.SelectedDate, 
                              IsBlank(Date_To.SelectedDate) || ThisRecord.InvoiceDate <= 
                          Date_To.SelectedDate 
                          )
                        LayoutMinHeight: =16
                        LayoutMinWidth: =16
                        Width: =Parent.Width
                      Children:
                        - InvoiceId1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="InvoiceId"
                              FieldName: ="cr61e_invoiceidentifier"
                              FieldType: ="s"
                              Order: =1
                        - VendorName1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="VendorName"
                              FieldName: ="cr61e_vendorname"
                              FieldType: ="s"
                              Order: =2
                        - InvoiceDate1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="InvoiceDate"
                              FieldName: ="cr61e_invoicedate"
                              FieldType: ="d"
                              Order: =3
                        - Amount1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="Amount"
                              FieldName: ="cr61e_invoiceamount"
                              FieldType: ="$"
                              Order: =4
                        - ApprovalStatus1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="ApprovalStatus"
                              FieldName: ="cr61e_approvalstatus"
                              FieldType: ="s"
                              Order: =5
                        - ApprovalRaisedDate1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="ApprovalRaisedDate"
                              FieldName: ="cr61e_approvalraiseddate"
                              FieldType: ="d"
                              Order: =6
                        - ApprovalReceivedDate1:
                            Control: TableDataField@1.5.0
                            Variant: textualColumn
                            IsLocked: true
                            Properties:
                              FieldDisplayName: ="ApprovalReceivedDate"
                              FieldName: ="cr61e_approvalreceiveddate"
                              FieldType: ="d"
                              Order: =7`,
  },
];
