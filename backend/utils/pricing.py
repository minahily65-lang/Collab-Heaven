def calculate_price(workspace_type, level, hours, people_count):
    # Base price per hour based on workspace type
    base_prices = {
        "cabin": 500,
        "hall": 1000,
        "floor": 2000
    }

    # Level multipliers
    level_multiplier = {
        "basic": 1.0,
        "standard": 1.5,
        "premium": 2.0
    }

    base_price = base_prices.get(workspace_type, 500)
    multiplier = level_multiplier.get(level, 1.0)

    total = base_price * multiplier * hours

    # Optional: adjust based on people
    if people_count > 5:
        total += (people_count - 5) * 50

    advance = total * 0.3
    remaining = total - advance

    return total, advance, remaining