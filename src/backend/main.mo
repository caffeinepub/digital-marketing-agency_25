import Text "mo:core/Text";
import List "mo:core/List";

actor {
  type ContactForm = {
    name : Text;
    email : Text;
    website : Text;
  };

  let contactForms = List.empty<ContactForm>();

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, website : Text) : async () {
    let contactForm : ContactForm = {
      name;
      email;
      website;
    };
    contactForms.add(contactForm);
  };

  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    contactForms.toArray();
  };
};
