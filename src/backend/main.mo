import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";

actor {
  type Role = {
    #shopOwner;
    #deliveryPartner;
    #customer;
  };

  module Role {
    public func fromText(text : Text) : Role {
      switch (text) {
        case ("Shop Owner") { #shopOwner };
        case ("Delivery Partner") { #deliveryPartner };
        case ("Customer") { #customer };
        case (_) { Runtime.trap("Invalid role text: " # text) };
      };
    };

    public func toText(role : Role) : Text {
      switch (role) {
        case (#shopOwner) { "Shop Owner" };
        case (#deliveryPartner) { "Delivery Partner" };
        case (#customer) { "Customer" };
      };
    };
  };

  type InvestmentRange = {
    #fiftyKToOneL;
    #oneLToTenL;
    #tenLPlus;
  };

  module InvestmentRange {
    public func fromText(text : Text) : InvestmentRange {
      switch (text) {
        case ("₹50K–₹1L") { #fiftyKToOneL };
        case ("₹1L–₹10L") { #oneLToTenL };
        case ("₹10L+") { #tenLPlus };
        case (_) { Runtime.trap("Invalid investment range: " # text) };
      };
    };

    public func toText(range : InvestmentRange) : Text {
      switch (range) {
        case (#fiftyKToOneL) { "₹50K–₹1L" };
        case (#oneLToTenL) { "₹1L–₹10L" };
        case (#tenLPlus) { "₹10L+" };
      };
    };
  };

  type Registration = {
    fullName : Text;
    mobileNumber : Text;
    email : Text;
    role : Role;
    area : Text;
    timestamp : Int;
  };

  type InvestorLead = {
    fullName : Text;
    email : Text;
    phoneNumber : Text;
    investmentRange : InvestmentRange;
    message : Text;
    timestamp : Int;
  };

  let registrationsList = List.empty<Registration>();
  let investorLeadsList = List.empty<InvestorLead>();

  let adminPassword = "citycart2026";

  public shared ({ caller }) func submitRegistration(
    fullName : Text,
    mobileNumber : Text,
    email : Text,
    roleText : Text,
    area : Text,
  ) : async () {
    let role = Role.fromText(roleText);
    let registration : Registration = {
      fullName;
      mobileNumber;
      email;
      role;
      area;
      timestamp = Time.now();
    };
    registrationsList.add(registration);
  };

  public shared ({ caller }) func submitInvestorLead(
    fullName : Text,
    email : Text,
    phoneNumber : Text,
    investmentRangeText : Text,
    message : Text,
  ) : async () {
    let investmentRange = InvestmentRange.fromText(investmentRangeText);
    let lead : InvestorLead = {
      fullName;
      email;
      phoneNumber;
      investmentRange;
      message;
      timestamp = Time.now();
    };
    investorLeadsList.add(lead);
  };

  public query ({ caller }) func getAllRegistrations(password : Text) : async [Registration] {
    if (password != adminPassword) {
      Runtime.trap("Invalid password. Access denied.");
    };
    registrationsList.toArray();
  };

  public query ({ caller }) func getAllInvestorLeads(password : Text) : async [InvestorLead] {
    if (password != adminPassword) {
      Runtime.trap("Invalid password. Access denied.");
    };
    investorLeadsList.toArray();
  };
};
