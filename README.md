# Parsing
HTML parsing is the process of analyzing raw HTML markup to extract structural components like tags, attributes, and content, converting them into a structured Document Object Model (DOM) tree

Two steps are included in parsing:
- Tokenization:- The parser scans HTML character-by-character using a state machine to identify tokens such as start/end tags, attributes, and text data.

- DOM Tree Construction:- These tokens are organized into a hierarchical tree structure where each node represents an element which allows traversal

# CSSOM Tree

The CSS Object Model (CSSOM) tree is a tree-like data structure that maps the style rules applied to an HTML document, similar to the HTML DOM tree.

# Render Tree

After the creation of the DOM and CSSOM tree Render tree is formed by merging the DOM and CSSOM tree.

# Event Bubbling

The event starts from the target element and travels upward through its ancestors.
Example: Child → Parent → Grandparent

# Event Capturing:
The event starts from the ancestor and travels down to the target element.
Example: Grandparent → Parent → Child

# Event Delegation:
A parent element handles events for its child elements using event bubbling. This helps us to reduce the number of event listeners